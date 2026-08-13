@echo off
setlocal
cd /d "%~dp0"

echo [1/4] Starting PostgreSQL...
docker compose up -d db
if errorlevel 1 goto :error

echo [2/4] Preparing FastAPI...
cd backend
if not exist .env copy .env.example .env >nul
if not exist .venv python -m venv .venv
call .venv\Scripts\activate.bat
python -m pip install --upgrade pip
pip install -r requirements.txt
if errorlevel 1 goto :error

echo [3/4] Preparing React frontend...
cd ..\frontend
if not exist .env copy .env.example .env >nul
call npm install
if errorlevel 1 goto :error

cd ..
echo [4/4] Setup complete.
echo Run run-local.bat to start the project.
pause
exit /b 0

:error
echo.
echo Setup failed. Check that Docker, Python and Node.js/npm are installed and available in PATH.
pause
exit /b 1
