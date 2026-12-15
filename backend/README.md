# Gen-Z Tech Backend (FastAPI)

## Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
```

## Run Backend

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

## Run Tests

```powershell
cd backend
.\.venv\Scripts\python.exe -m pytest -v
```

## Deploy on Vercel (Serverless)

1. **Root Directory**: `backend`
2. **Framework Preset**: `FastAPI` (entrypoint `app/main.py` exposing `app`)
3. **Install Command**: `pip install -r requirements.txt`
4. **Environment Variables** (set in Vercel Project Settings, no quotes):
   - `DATABASE_URL` (PostgreSQL connection string from Neon/Supabase; `postgres://` and `postgresql://` are normalized automatically)
   - `CORS_ORIGINS` (comma-separated, e.g. `http://localhost:5173,https://your-frontend.vercel.app`)
   - `ANTHROPIC_API_KEY`
   - `ANTHROPIC_MODEL`
   - `SMTP_HOST`
   - `SMTP_PORT`
   - `SMTP_USER`
   - `SMTP_PASSWORD`
   - `NOTIFY_EMAIL`
5. **Frontend**: Set `VITE_API_BASE_URL` in your frontend Vercel project to the deployed backend URL (no trailing slash).
6. **Note on Rate Limiting**: The in-memory rate limiter is per serverless instance; duplicate-submission protection uses the database so it works across instances.
