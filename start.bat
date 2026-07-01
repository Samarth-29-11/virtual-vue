@echo off
:: Change directory to the folder where this batch file is located
cd /d "%~dp0"

echo ===================================================
echo   Starting VirtualVue Website
echo ===================================================
echo.

:: Check if node_modules directory exists
if not exist node_modules (
    echo [INFO] node_modules folder is missing. Installing dependencies first...
    where bun >nul 2>nul
    if %errorlevel% equ 0 (
        echo [INFO] Using bun to install dependencies...
        call bun install
    ) else (
        echo [INFO] Using npm to install dependencies...
        call npm install
    )
    echo.
)

:: Check if bun is installed, otherwise fallback to npm
where bun >nul 2>nul
if %errorlevel% equ 0 (
    echo [INFO] bun detected. Launching development server with bun...
    bun run dev --open
) else (
    echo [INFO] bun not found. Launching development server with npm...
    npm run dev -- --open
)

:: If the server closes or fails to start, pause so the user can see errors
pause
