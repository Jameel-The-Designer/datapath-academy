/* ==========================================================================
   DataPath Academy — AI feedback prompt generator
   Builds a copy-paste prompt with full context for ChatGPT / Claude / any
   chatbot, so the learner gets real feedback without this site ever
   calling an API itself.
   ========================================================================== */

window.DPA = window.DPA || {};

DPA.PromptGenerator = (function () {
  function build(project, userCode, userNotes) {
    const lines = [
      `I'm working through "DataPath Academy" — a self-paced, offline-first website that teaches Python for data analysis from absolute scratch (variables and loops, up through NumPy, pandas, and matplotlib), organized into weekly projects.`,
      ``,
      `I just finished Project ${project.number}: "${project.title}".`,
      ``,
      `PROJECT BACKGROUND: ${project.background}`,
      ``,
      `PROJECT PURPOSE: ${project.purpose}`,
      ``,
      `SKILLS THIS PROJECT IS MEANT TO EXERCISE: ${project.skillsUsed.join(", ")}`,
      ``,
      `WHAT I WAS ASKED TO DO:`,
      ...project.tasks.map((t, i) => `${i + 1}. ${t}`),
      ``,
      `MY CODE:`,
      "```python",
      (userCode || "# (paste your code here)").trim(),
      "```",
    ];

    if (userNotes && userNotes.trim()) {
      lines.push(``, `MY OWN NOTES / WHAT I FOUND:`, userNotes.trim());
    }

    lines.push(
      ``,
      `Please review my code and reasoning like a senior data analyst mentoring a junior:`,
      `1. Point out anything incorrect, fragile, or that would break on messier real-world data.`,
      `2. Suggest more idiomatic / efficient ways to write specific lines, and explain *why* they're better.`,
      `3. Tell me honestly whether my written findings/summary (if included above) actually follow from the data, or if I'm overstating/understating something.`,
      `4. Rate my solution out of 10 for a "junior data analyst project", and tell me the single most important thing to improve before the next project.`,
      `Please be direct and specific — reference exact lines or logic, not generic advice.`
    );

    return lines.join("\n");
  }

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      return false;
    }
  }

  return { build, copyToClipboard };
})();
