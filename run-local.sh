#!/usr/bin/env bash
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"
docker compose up -d db

cleanup() {
  kill "$BACK_PID" "$FRONT_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

cd "$ROOT/backend"
source .venv/bin/activate
uvicorn app.main:app --reload --port 8000 &
BACK_PID=$!

cd "$ROOT/frontend"
npm run dev -- --host 0.0.0.0 &
FRONT_PID=$!

echo ""
echo "SOGEM is starting:"
echo "Website: http://localhost:5173"
echo "Admin:   http://localhost:5173/admin"
echo "API:     http://localhost:8000/docs"
echo "Press Ctrl+C to stop frontend/backend. PostgreSQL stays running."
wait
