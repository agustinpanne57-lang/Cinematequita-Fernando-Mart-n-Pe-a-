@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo No se encontro Node.js. Instala Node.js 24 LTS desde https://nodejs.org/.
  pause
  exit /b 1
)
if not exist "node_modules\electron\dist\electron.exe" (
  echo Todavia no esta instalado. Ejecutando instalacion inicial...
  call npm install
  if errorlevel 1 (
    echo No se pudieron instalar las dependencias.
    pause
    exit /b 1
  )
)
call npm start
if errorlevel 1 pause
