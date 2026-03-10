@echo off
REM SoundWave Music Streaming Application Launcher
REM This batch file starts a local server and opens the music website

setlocal enabledelayedexpansion

REM Get the directory where this script is located
set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%"

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel%==0 (
    echo Starting SoundWave with Node.js...
    npx http-server -p 8888 -c-1
) else (
    REM If Node.js is not available, try Python
    where python >nul 2>nul
    if %errorlevel%==0 (
        echo Starting SoundWave with Python...
        python -m http.server 8888
    ) else (
        REM Fallback: Just open the file directly
        echo Starting SoundWave (Direct mode)...
        timeout /t 2
        start "" "index.html"
        exit /b
    )
)

REM Open the website in default browser
timeout /t 2
start http://localhost:8888
