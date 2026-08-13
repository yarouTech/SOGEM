# SOGEM Backend — FastAPI + PostgreSQL

## What it does
- Serves the public site content.
- Stores quote/contact inquiries in PostgreSQL.
- Protects admin endpoints with `X-Admin-Key`.
- Exposes automatic API docs at `http://localhost:8000/docs`.
- Includes Alembic migrations for production-style schema changes.

## Local setup
1. Copy `.env.example` to `.env`.
2. Start PostgreSQL from the project root with `docker compose up -d db`.
3. Create a virtual environment: `python -m venv .venv`.
4. Activate it.
5. Run `pip install -r requirements.txt`.
6. Start the API: `uvicorn app.main:app --reload --port 8000`.

For easy local work, `AUTO_CREATE_TABLES=true` creates missing tables automatically. For migration-driven workflows, set it to false and run `alembic upgrade head`.
