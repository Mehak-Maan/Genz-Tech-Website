# Gen-Z Tech Backend (FastAPI)

## Setup

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

## Run Backend

```bash
uvicorn app.main:app --reload --port 8000
```

## Run Frontend (from project root)

```bash
npm run dev
```

## Run Tests

```bash
cd backend
pytest
```
