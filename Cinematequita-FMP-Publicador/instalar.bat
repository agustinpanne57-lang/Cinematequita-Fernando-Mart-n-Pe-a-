@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================
echo   CINEMATEQUITA FERNANDO MARTIN PENA - INSTALACION INICIAL
echo ============================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo No se encontro Node.js.
  echo Instala Node.js 24 LTS desde https://nodejs.org/ y vuelve a ejecutar este archivo.
  echo.
  pause
  exit /b 1
)
echo Instalando Electron y dependencias. Se necesita conexion a internet.
call npm install
if errorlevel 1 (
  echo.
  echo Hubo un error durante la instalacion. Revisa tu conexion e intenta nuevamente.
  pause
  exit /b 1
)
echo.
echo Instalacion completada. Ahora podes abrir iniciar.bat.
pause
