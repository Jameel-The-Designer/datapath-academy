@echo off
echo Starting DataPath Academy locally...
echo.
echo Once it starts, open this in your browser: http://localhost:8000
echo Press Ctrl+C in this window to stop the server.
echo.
cd /d "%~dp0"
python -m http.server 8000
if errorlevel 1 (
    echo.
    echo Could not start with "python". Trying "py"...
    py -m http.server 8000
)
pause
