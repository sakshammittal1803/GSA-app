@echo off
REM GSA Master - Startup Script for Windows
REM This script starts the GSA Master application

echo.
echo ========================================
echo   GSA Master - Starting Application
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed
    echo Please install Node.js 14.0.0 or higher
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

REM Display Node.js version
echo [INFO] Node.js version:
node --version
echo.

REM Check if .env file exists
if not exist .env (
    echo [WARNING] .env file not found
    if exist .env.example (
        echo [INFO] Creating .env from .env.example...
        copy .env.example .env
        echo [SUCCESS] Created .env file
        echo [WARNING] Please update .env with your configuration
        echo.
    ) else (
        echo [ERROR] .env.example not found
        pause
        exit /b 1
    )
)

REM Create data directories
echo [INFO] Checking data directories...
if not exist data mkdir data
if not exist data\video-library mkdir data\video-library
if not exist data\video-library\uploaded mkdir data\video-library\uploaded
if not exist data\video-library\dubbed mkdir data\video-library\dubbed
if not exist data\video-library\dubbed-backup mkdir data\video-library\dubbed-backup
if not exist logs mkdir logs
echo [SUCCESS] Data directories ready
echo.

REM Start the application
echo [INFO] Starting GSA Master...
echo.
echo ========================================
echo   Application Running
echo ========================================
echo.
echo   Local:    http://localhost:8000
echo   Network:  http://127.0.0.1:8000
echo.
echo   Press Ctrl+C to stop
echo.
echo ========================================
echo.

node server.js

pause
