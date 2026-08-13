@echo off
setlocal
cd /d "%~dp0"

docker compose up -d db
if errorlevel 1 (
  echo Could not start PostgreSQL. Is Docker Desktop running?
  pause
  exit /b 1
)

start "SOGEM FastAPI" cmd /k "cd /d %~dp0backend && call .venv\Scripts\activate.bat && uvicorn app.main:app --reload --port 8000"
start "SOGEM React" cmd /k "cd /d %~dp0frontend && npm run dev -- --host 0.0.0.0"

echo Website: http://localhost:5173
echo Admin:   http://localhost:5173/admin
echo API:     http://localhost:8000/docs
exit /b 0
