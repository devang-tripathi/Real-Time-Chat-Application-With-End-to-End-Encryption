@echo off
:: This script will request Administrator privileges and start MongoDB
:: Double-click this file to run it

echo ========================================
echo   Starting MongoDB (Admin Required)
echo ========================================
echo.

:: Check if running as Administrator
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Running as Administrator - Good!
    echo.
    goto :startMongoDB
) else (
    echo Requesting Administrator privileges...
    echo.
    :: Re-run this script as Administrator
    powershell -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)

:startMongoDB
echo Checking MongoDB service status...
sc query MongoDB >nul 2>&1
if %errorLevel% == 0 (
    echo MongoDB service found.
    echo.
    echo Starting MongoDB...
    net start MongoDB
    if %errorLevel% == 0 (
        echo.
        echo ========================================
        echo   MongoDB Started Successfully!
        echo ========================================
        echo.
        echo You can now start your backend server.
        echo.
    ) else (
        echo.
        echo ========================================
        echo   Failed to Start MongoDB
        echo ========================================
        echo.
        echo Please check the error message above.
        echo.
    )
) else (
    echo.
    echo ========================================
    echo   MongoDB Service Not Found
    echo ========================================
    echo.
    echo MongoDB is not installed on this computer.
    echo.
    echo To install MongoDB:
    echo   1. Download from: https://www.mongodb.com/try/download/community
    echo   2. Install MongoDB Community Server
    echo   3. Make sure to install as a Windows Service
    echo.
)

echo.
echo Press any key to exit...
pause >nul

