@echo off
title Crop Prediction - Launcher
echo ============================================
echo    Crop Prediction - Starting All Services
echo ============================================
echo.

:: ---- Start Backend ----
echo [1/2] Starting Backend (Flask)...
cd /d "%~dp0backend"
start "Crop Prediction - Backend" cmd /k "python app.py"

:: Wait a moment for the backend to initialize
timeout /t 3 /nobreak > NUL
echo       Backend is running at http://localhost:5000
echo.

:: ---- Start Frontend ----
echo [2/2] Starting Frontend (React)...
cd /d "%~dp0frontend"
start "Crop Prediction - Frontend" cmd /k "npm start"

timeout /t 3 /nobreak > NUL
echo       Frontend is running at http://localhost:3000
echo.

echo ============================================
echo    All services started successfully!
echo ============================================
echo.
echo    Backend  : http://localhost:5000
echo    Frontend : http://localhost:3000
echo.
echo    Close the backend and frontend windows
echo    to stop the servers.
echo ============================================
pause
