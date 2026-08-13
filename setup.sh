#!/usr/bin/env bash
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"

echo "[1/4] Starting PostgreSQL..."
docker compose up -d db

echo "[2/4] Preparing FastAPI..."
cd "$ROOT/backend"
[ -f .env ] || cp .env.example .env
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements.txt

echo "[3/4] Preparing React frontend..."
cd "$ROOT/frontend"
[ -f .env ] || cp .env.example .env
npm install

echo "[4/4] Setup complete. Run ./run-local.sh"
