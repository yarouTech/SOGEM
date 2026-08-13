# SOGEM — React + FastAPI + PostgreSQL

This is the editable full-stack version of the SOGEM concept website.

## Project folders

```text
sogem-react-fastapi-postgres/
├── frontend/                 React + Vite public website + hidden admin UI
├── backend/                  Python FastAPI REST API
├── docker-compose.yml        Local PostgreSQL database
├── README.md                 Main local-development guide
├── TECH_STACK.md             Technologies and architecture
├── START_HERE.txt            Short first-run guide
├── setup.bat / setup.sh      Install local dependencies
└── run-local.bat / .sh       Start database + backend + frontend
```

## Architecture

```text
Browser
  │
  ▼
React + Vite :5173
  │  /api
  ▼
FastAPI :8000
  │
  ▼
PostgreSQL :5432
```

## Fastest local setup

### Requirements
- Node.js + npm
- Python 3.11 or newer recommended
- Docker Desktop (easiest way to run PostgreSQL)

### Windows
1. Extract the project.
2. Double-click `setup.bat` once.
3. Double-click `run-local.bat` whenever you want to work.
4. Open `http://localhost:5173`.

### macOS / Linux
```bash
chmod +x setup.sh run-local.sh
./setup.sh
./run-local.sh
```

## URLs
- Website: `http://localhost:5173`
- Hidden admin: `http://localhost:5173/admin`
- FastAPI: `http://localhost:8000`
- Interactive API docs: `http://localhost:8000/docs`
- API health: `http://localhost:8000/api/health`

## Default local admin key
`SOGEM` admin endpoints use the header `X-Admin-Key`.

Default development value:

```text
sogem-local-admin
```

Change `backend/.env` before any real deployment.

## Where to make your rectifications

### Visual design / animations
`frontend/src/styles.css`

### Website page structure
`frontend/src/components/Site.jsx`

### Contact/devis form
`frontend/src/components/ContactModal.jsx`

### Hidden admin interface
`frontend/src/components/AdminPanel.jsx`

### Frontend fallback text
`frontend/src/defaultContent.js`

### Persistent website content
Stored in PostgreSQL table `site_content`. The hidden admin edits this through FastAPI.

### Backend routes
`backend/app/api/routes/`

### Database models
`backend/app/models/`

### Database configuration
`backend/.env`

## PostgreSQL without Docker
If you already have PostgreSQL installed locally, create a database/user and set `DATABASE_URL` inside `backend/.env`. Example:

```env
DATABASE_URL=postgresql+psycopg://sogem:sogem@localhost:5432/sogem
```

You can then skip `docker compose up -d db`.

## Migrations
For simple local editing, `AUTO_CREATE_TABLES=true` is enabled so the backend creates missing tables automatically.

For a stricter migration workflow:

```bash
cd backend
# set AUTO_CREATE_TABLES=false in .env
alembic upgrade head
```

Create a future migration with:

```bash
alembic revision --autogenerate -m "describe change"
alembic upgrade head
```

## Current backend data
- `site_content`: editable website content stored as PostgreSQL JSONB.
- `inquiries`: customer quotation/contact requests.

The backend is deliberately structured so we can later add normalized tables for products, categories, users, orders, stock, loyalty points, media, and synchronization with SOGEM's existing stock/cash-register software.
