import logging
import smtplib
from email.message import EmailMessage
from app.config import settings

logger = logging.getLogger("genz.email")


def send_contact_notification(
    msg_id: int,
    name: str,
    email: str,
    project_types: list[str],
    message: str,
) -> None:
    if not (settings.smtp_host and settings.smtp_user and settings.smtp_password and settings.notify_email):
        logger.info(
            "SMTP not configured; skipping email for contact_id=%s name=%s email=%s types=%s",
            msg_id,
            name,
            email,
            project_types,
        )
        return

    em = EmailMessage()
    em["Subject"] = f"[Gen-Z Tech] New project inquiry from {name}"
    em["From"] = settings.smtp_user
    em["To"] = settings.notify_email
    em["Reply-To"] = email
    em.set_content(
        f"ID: {msg_id}\n"
        f"Name: {name}\n"
        f"Email: {email}\n"
        f"Project types: {', '.join(project_types) or 'None selected'}\n\n"
        f"Message:\n{message}\n"
    )

    try:
        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=10) as server:
            server.starttls()
            server.login(settings.smtp_user, settings.smtp_password)
            server.send_message(em)
        logger.info("Sent contact notification email for contact_id=%s", msg_id)
    except Exception as exc:
        logger.warning("Failed to send contact email for contact_id=%s: %s", msg_id, exc)
