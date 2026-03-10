@echo off
REM Create Desktop Shortcut for SoundWave

setlocal enabledelayedexpansion

REM Get the script directory
set "SCRIPT_DIR=%~dp0"

REM Create shortcut using PowerShell
powershell -Command ^
"$WshShell = New-Object -ComObject WScript.Shell; ^
$Shortcut = $WshShell.CreateShortcut([System.Environment]::GetFolderPath('Desktop') + '\SoundWave.lnk'); ^
$Shortcut.TargetPath = '%SCRIPT_DIR%SoundWave.vbs'; ^
$Shortcut.WorkingDirectory = '%SCRIPT_DIR%'; ^
$Shortcut.Description = 'SoundWave - Music Streaming Application'; ^
$Shortcut.WindowStyle = 1; ^
$Shortcut.Save()"

echo.
echo Shortcut created on Desktop!
echo You can now double-click "SoundWave" on your desktop to launch the app.
pause
