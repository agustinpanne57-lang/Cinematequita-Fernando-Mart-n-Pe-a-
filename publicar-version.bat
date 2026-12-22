@echo off
chcp 65001 >nul
cd /d "%~dp0"
where git >nul 2>nul
if errorlevel 1 (
  echo No se encontro Git.
  echo Instala Git for Windows desde https://git-scm.com/download/win
  echo Despues cerra esta ventana y volve a ejecutar publicar-version.bat.
  echo.
  pause
  exit /b 1
)
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0publicar-version.ps1"
if errorlevel 1 (
  echo.
  echo La publicacion no se completo. Lee el mensaje anterior.
)
echo.
pause
