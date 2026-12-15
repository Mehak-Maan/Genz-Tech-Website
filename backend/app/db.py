import logging
import os
from collections.abc import Generator
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker
from app.config import settings

logger = logging.getLogger("genz.db")


def _resolve_db_url(raw_url: str) -> str:
    url = (raw_url or "").strip()
    if not url:
        if os.getenv("VERCEL"):
            logger.warning("DATABASE_URL is not set on Vercel; falling back to /tmp/genz_tech.db")
            return "sqlite:////tmp/genz_tech.db"
        return "sqlite:///./genz_tech.db"
    if url.startswith("postgres://"):
        return "postgresql+psycopg://" + url[len("postgres://") :]
    if url.startswith("postgresql://"):
        return "postgresql+psycopg://" + url[len("postgresql://") :]
    return url


db_url = _resolve_db_url(settings.database_url)
is_sqlite = db_url.startswith("sqlite")

engine_kwargs: dict = {"future": True, "pool_pre_ping": True}
if is_sqlite:
    engine_kwargs["connect_args"] = {"check_same_thread": False}
else:
    engine_kwargs["pool_size"] = 2
    engine_kwargs["max_overflow"] = 3

engine = create_engine(db_url, **engine_kwargs)
SessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False, class_=Session)


class Base(DeclarativeBase):
    pass


_tables_created = False


def ensure_tables() -> None:
    global _tables_created
    if _tables_created:
        return
    try:
        Base.metadata.create_all(bind=engine)
        _tables_created = True
    except Exception as exc:
        logger.error("Failed to initialize database tables: %s", exc)


def get_db() -> Generator[Session, None, None]:
    ensure_tables()
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
