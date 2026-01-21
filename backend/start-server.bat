@echo off
echo Starting Backend Server...
cd /d %~dp0
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)
echo.
echo Starting server on port 5000...
echo.
node server.js
pause

