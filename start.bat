@echo off
REM ============================================
REM MongoDB Atlas API Showcase — Quick Start
REM ============================================
REM This script installs dependencies and starts the application.
REM Your credentials are NEVER stored in this project or sent anywhere
REM other than directly to the MongoDB Atlas API (cloud.mongodb.com).

echo.
echo ══════════════════════════════════════════════════════════
echo       MongoDB Atlas API Showcase — Starting Up...
echo ══════════════════════════════════════════════════════════
echo   Security: All credentials stay on YOUR machine.
echo   No data is sent to any third party — only to Atlas.
echo ══════════════════════════════════════════════════════════
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ERROR: Node.js is not installed. Please install Node.js 18+ from https://nodejs.org
    pause
    exit /b 1
)

echo Node.js detected
echo.

REM Install dependencies
echo Installing dependencies...
call npm install --silent 2>nul
cd backend && call npm install --silent 2>nul && cd ..
cd frontend && call npm install --silent 2>nul && cd ..
echo Dependencies installed
echo.

REM Start the application
echo Starting the application...
echo.
echo    Frontend: http://localhost:5173
echo    Backend:  http://localhost:3001
echo.
echo ──────────────────────────────────────────────────────────
echo   Open http://localhost:5173 in your browser to get started
echo   Press Ctrl+C to stop the application
echo ──────────────────────────────────────────────────────────
echo.

call npm run dev
