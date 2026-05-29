@echo off
echo Starting Real Madrid CF Platform...

echo Starting Backend Server...
start "Backend Server" cmd /k "cd server && npm run dev"

echo Starting Frontend Client...
start "Frontend Client" cmd /k "cd client && npm run dev"

echo Both servers are starting up!
echo The frontend will be available at http://localhost:5173
echo The backend will be available at http://localhost:5000
echo.
echo You can close this window, but keep the two new black windows open to keep the project running.
pause
