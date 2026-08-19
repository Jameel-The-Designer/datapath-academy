/* ==========================================================================
   DataPath Academy — In-browser Python runner (Pyodide)
   Loaded from CDN on first use, then cached by the service worker so it
   keeps working offline. Every run gets a fresh namespace (no leaked state
   between separate exercises). Matplotlib figures are captured as PNGs.
   ========================================================================== */

window.DPA = window.DPA || {};

DPA.CodeRunner = (function () {
  const PYODIDE_VERSION = "v0.26.4";
  const CDN_BASE = `https://cdn.jsdelivr.net/pyodide/${PYODIDE_VERSION}/full/`;

  let pyodideInstance = null;
  let loadingPromise = null;

  function _loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) return resolve();
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () =>
        reject(new Error("Couldn't load the Python engine. It needs internet the first time (then it's cached for offline use)."));
      document.head.appendChild(s);
    });
  }

  function ensureLoaded(onProgress) {
    if (pyodideInstance) return Promise.resolve(pyodideInstance);
    if (loadingPromise) return loadingPromise;
    loadingPromise = (async () => {
      if (onProgress) onProgress("Downloading Python engine (first time only)…");
      if (!window.loadPyodide) {
        await _loadScript(CDN_BASE + "pyodide.js");
      }
      const pyodide = await window.loadPyodide({ indexURL: CDN_BASE });
      pyodideInstance = pyodide;
      return pyodide;
    })();
    return loadingPromise;
  }

  async function run(code, opts) {
    opts = opts || {};
    let pyodide;
    try {
      pyodide = await ensureLoaded(opts.onProgress);
    } catch (e) {
      return { output: "", error: String(e.message || e), images: [] };
    }

    if (opts.onProgress) opts.onProgress("Running…");

    try {
      await pyodide.loadPackagesFromImports(code);
    } catch (e) {
      // best-effort: unknown/unavailable packages just won't be pre-loaded
    }

    pyodide.globals.set("_dpa_user_code", code);

    const wrapped = `
import io, contextlib, traceback

try:
    import matplotlib
    matplotlib.use("Agg")
except Exception:
    pass

_dpa_buf = io.StringIO()
_dpa_error = None
try:
    with contextlib.redirect_stdout(_dpa_buf):
        exec(_dpa_user_code, {})
except Exception:
    _dpa_error = traceback.format_exc()
_dpa_output = _dpa_buf.getvalue()
`;

    try {
      await pyodide.runPythonAsync(wrapped);
    } catch (e) {
      return { output: "", error: String(e.message || e), images: [] };
    }

    const output = pyodide.globals.get("_dpa_output");
    const error = pyodide.globals.get("_dpa_error");

    let images = [];
    try {
      const captureCode = `
import sys, io, base64
_dpa_images = []
if "matplotlib.pyplot" in sys.modules:
    _plt = sys.modules["matplotlib.pyplot"]
    for _num in _plt.get_fignums():
        _fig = _plt.figure(_num)
        _b = io.BytesIO()
        _fig.savefig(_b, format="png", bbox_inches="tight", facecolor="white")
        _dpa_images.append(base64.b64encode(_b.getvalue()).decode("ascii"))
    _plt.close("all")
_dpa_images
`;
      const imgResult = await pyodide.runPythonAsync(captureCode);
      images = imgResult && imgResult.toJs ? imgResult.toJs() : (imgResult || []);
    } catch (e) {
      images = [];
    }

    return { output: output || "", error: error || null, images };
  }

  function isLoaded() {
    return !!pyodideInstance;
  }

  async function preloadFile(filename, content, onProgress) {
    const pyodide = await ensureLoaded(onProgress);
    // Write using the exact absolute path Python's own open("relative/path") will
    // resolve to (Python's os.getcwd(), not "/" — pyodide.FS's relative-path
    // resolution doesn't reliably agree with Python's, so absolute paths avoid
    // silent ENOENT-style ErrnoErrors).
    const cwd = pyodide.runPython("import os; os.getcwd()");
    const absPath = filename.startsWith("/") ? filename : `${cwd}/${filename}`;
    const dir = absPath.includes("/") ? absPath.slice(0, absPath.lastIndexOf("/")) : "";
    if (dir) {
      try {
        pyodide.FS.mkdirTree(dir);
      } catch (e) {
        /* already exists */
      }
    }
    pyodide.FS.writeFile(absPath, content);
  }

  return { run, ensureLoaded, isLoaded, preloadFile };
})();
