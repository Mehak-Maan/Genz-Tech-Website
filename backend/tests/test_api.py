from fastapi.testclient import TestClient
from app.db import Base, engine
from app.main import app
from app.routers.contact import contact_limiter

Base.metadata.create_all(bind=engine)
client = TestClient(app)


def test_health() -> None:
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json() == {"ok": True}


def test_contact_invalid() -> None:
    contact_limiter._hits.clear()
    res = client.post(
        "/api/contact",
        json={"name": "", "email": "bad-email", "types": [], "message": "short"},
    )
    assert res.status_code == 422
    data = res.json()
    assert data["ok"] is False
    assert "name" in data["errors"]
    assert "email" in data["errors"]
    assert "msg" in data["errors"]


def test_contact_valid_and_rate_limit() -> None:
    contact_limiter._hits.clear()
    for i in range(5):
        res = client.post(
            "/api/contact",
            json={
                "name": "Alex",
                "email": f"alex{i}@example.com",
                "types": ["Website"],
                "message": f"Building a cool new app #{i}!",
            },
        )
        assert res.status_code == 200
        assert res.json()["ok"] is True
        assert isinstance(res.json()["id"], int)

    res = client.post(
        "/api/contact",
        json={
            "name": "Alex",
            "email": "alex99@example.com",
            "types": [],
            "message": "This should be rate limited.",
        },
    )
    assert res.status_code == 429


def test_chat_fallback_without_key() -> None:
    res = client.post(
        "/api/chat",
        json={"message": "What can you build?", "history": []},
    )
    assert res.status_code == 200
    assert "Websites, mobile apps" in res.json()["reply"]
