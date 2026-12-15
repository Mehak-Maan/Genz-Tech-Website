# Gen-Z Tech — Website & API

**Turning Ideas into Technology.**  
A modern full-stack web application for Gen-Z Tech, built with **React (Vite + React Router + Three.js)** and a **FastAPI + SQLAlchemy + SQLite** backend. *(The previous static HTML version is preserved at tag `legacy-static-v5`.)*

## Tech Stack

- **Frontend**: React 18, Vite 5, React Router v6, Three.js
- **Backend**: FastAPI, Uvicorn, SQLAlchemy 2.x, Pydantic v2, SQLite (configurable via `DATABASE_URL`)
- **AI Chat (GZ Bot)**: Anthropic API (with automatic hard-coded fallback when `ANTHROPIC_API_KEY` is not set)

## Folder Structure

```text
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI app, CORS, lifespan DB init
│   │   ├── config.py        # Settings via pydantic-settings (.env)
│   │   ├── db.py            # SQLAlchemy engine & session
│   │   ├── models.py        # ContactMessage table
│   │   ├── schemas.py       # Pydantic v2 request/response schemas
│   │   ├── routers/         # /api/health, /api/contact, /api/chat
│   │   └── services/        # Rate limiter, SMTP email, LLM + fallback
│   ├── tests/
│   │   └── test_api.py      # Pytest suite
│   ├── .env.example         # Environment variable template
│   └── requirements.txt
├── backend/                 # FastAPI + SQLAlchemy + SQLite API
├── public/assets/           # Fonts (.woff2) and logo
├── src/
│   ├── components/          # Layout, Navbar, Footer, Robot, Hero3D, CtaBanner
│   ├── lib/api.js           # Frontend API helpers (/api/contact, /api/chat)
│   ├── pages/               # Home, Services, Work, Team, Contact
│   ├── styles/              # global.css, effects.css, robot.css
│   ├── App.jsx              # React Router routes
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js           # Vite config with /api -> http://localhost:8000 proxy
```

## Setup & Run (Windows PowerShell)

### 1. Backend (FastAPI)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

### 2. Frontend (Vite + React)

From the project root:

```powershell
npm install
npx vite --port 5173
```

Open `http://localhost:5173` in your browser.

## Environment Variables (`backend/.env.example`)

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | SQLAlchemy database URL (default: `sqlite:///./genz_tech.db`) |
| `CORS_ORIGINS` | Allowed frontend origins (default: `http://localhost:5173`) |
| `ANTHROPIC_API_KEY` | Optional Anthropic API key for GZ Bot (falls back to built-in answers if empty) |
| `ANTHROPIC_MODEL` | Anthropic model name (default: `claude-3-5-haiku-latest`) |
| `SMTP_HOST` | Optional SMTP server host for contact notifications |
| `SMTP_PORT` | SMTP port (default: `587`) |
| `SMTP_USER` | SMTP username |
| `SMTP_PASSWORD` | SMTP password |
| `NOTIFY_EMAIL` | Destination email for contact form notifications |

## Running Tests & Production Build

```powershell
# Backend tests
cd backend
.\.venv\Scripts\python.exe -m pytest -v

# Frontend production build (from project root)
npm run build
```
