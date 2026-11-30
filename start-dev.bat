@echo off
echo ========================================================
echo Starting Project Management Tool (MERN Stack)
echo ========================================================
echo.

:: 1. Setup backend .env if missing
if not exist "backend\.env" (
    if exist "backend\.env.example" (
        echo [INFO] Creating backend\.env from backend\.env.example...
        copy "backend\.env.example" "backend\.env" >nul
        echo [WARNING] Please ensure your MONGO_URI in backend\.env is set correctly!
    )
)

:: 2. Setup frontend .env if missing
if not exist "frontend\.env" (
    if exist "frontend\.env.example" (
        echo [INFO] Creating frontend\.env from frontend\.env.example...
        copy "frontend\.env.example" "frontend\.env" >nul
    )
)

:: 3. Check and install backend dependencies if missing
if not exist "backend\node_modules\" (
    echo [INFO] Installing backend dependencies...
    cd backend && call npm install && cd ..
)

:: 4. Check and install frontend dependencies if missing
if not exist "frontend\node_modules\" (
    echo [INFO] Installing frontend dependencies...
    cd frontend && call npm install && cd ..
)

echo.
echo [INFO] Launching Backend on port 5000...
start "Backend - Project Management Tool" cmd /k "cd backend && npm run dev"

echo [INFO] Launching Frontend on port 5173...
start "Frontend - Project Management Tool" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================================
echo Backend and Frontend have been launched in new windows!
echo Once loaded, open: http://localhost:5173
echo ========================================================
pause
