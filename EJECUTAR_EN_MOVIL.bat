@echo off
setlocal enabledelayedexpansion

:: Buscar la IP local (IPv4)
set "IP="
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address" /c:"Dirección IPv4"') do (
    if not defined IP (
        set "IP=%%a"
        set "IP=!IP: =!"
    )
)

cls
echo ========================================================
echo        WEB ACADEMY - SERVIDOR PARA ANDROID
echo ========================================================
echo.
echo 1. Asegúrate de que tu movil este en la MISMA RED Wi-Fi.
echo 2. En el navegador de tu Android, escribe esto:
echo.
echo    http://%IP%:8000
echo.
echo ========================================================
echo Presiona Ctrl+C para detener el servidor.
echo.

:: Intentar con Python (que suele venir en casi todas las instalaciones de dev)
python -m http.server 8000

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Python no esta instalado o no esta en el PATH.
    echo Por favor, instala Python o usa la extension Live Server de VS Code.
    pause
)
