# Technology Stack

## Frontend
- React
- Vite
- JavaScript / JSX
- Custom CSS animations and responsive layout
- Fetch API for backend communication

## Backend
- Python
- FastAPI
- SQLAlchemy 2
- Psycopg PostgreSQL driver
- Pydantic Settings
- Alembic migrations
- Uvicorn development server

## Database
- PostgreSQL
- `site_content` table stores editable site JSON using PostgreSQL JSONB.
- `inquiries` table stores customer quote requests.

## Local infrastructure
- Docker Compose can start PostgreSQL without installing it manually.
- Frontend runs on port 5173.
- Backend runs on port 8000.
- PostgreSQL runs on port 5432.

## Why this structure
The public presentation remains a React website, while all persistent data is handled by the Python API. This keeps the visual layer independent from backend/business logic and makes it possible to add products, accounts, orders, stock synchronization, loyalty points or a Flutter mobile app later without replacing the backend.
