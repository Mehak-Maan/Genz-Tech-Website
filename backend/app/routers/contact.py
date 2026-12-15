import re
from datetime import datetime, timedelta, timezone
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request, status
from fastapi.responses import JSONResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import ContactMessage
from app.schemas import ContactRequest, ContactResponse
from app.services.email import send_contact_notification
from app.services.ratelimit import RateLimiter

router = APIRouter(prefix="/api", tags=["contact"])
contact_limiter = RateLimiter(max_requests=5, window_seconds=600)
EMAIL_RE = re.compile(r"^\S+@\S+\.\S+$")


@router.post("/contact", response_model=ContactResponse)
def submit_contact(
    payload: ContactRequest,
    request: Request,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
) -> ContactResponse | JSONResponse:
    client_ip = request.client.host if request.client else "unknown"
    if not contact_limiter.allow(client_ip):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many requests. Please wait a few minutes and try again.",
        )

    name = payload.name.strip()
    email = payload.email.strip()
    message = payload.message.strip()

    errors: dict[str, str] = {}
    if not name:
        errors["name"] = "Please tell us your name."
    if not EMAIL_RE.match(email):
        errors["email"] = "Enter a valid email address."
    if len(message) < 10:
        errors["msg"] = "Tell us a little more (10+ characters)."

    if errors:
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            content={"ok": False, "errors": errors},
        )

    cutoff = datetime.now(timezone.utc) - timedelta(minutes=2)
    dup = db.execute(
        select(ContactMessage.id).where(
            ContactMessage.email == email,
            ContactMessage.message == message,
            ContactMessage.created_at >= cutoff,
        )
    ).first()
    if dup:
        return JSONResponse(
            status_code=status.HTTP_409_CONFLICT,
            content={"ok": False, "errors": {"msg": "We already received this message just now."}},
        )

    row = ContactMessage(
        name=name,
        email=email,
        project_types=", ".join(payload.types),
        message=message,
        ip=client_ip,
        status="new",
    )
    db.add(row)
    db.commit()
    db.refresh(row)

    background_tasks.add_task(
        send_contact_notification,
        row.id,
        name,
        email,
        payload.types,
        message,
    )
    return ContactResponse(ok=True, id=row.id)
