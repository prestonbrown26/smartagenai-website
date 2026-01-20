import logging
import requests
from django.conf import settings


logger = logging.getLogger(__name__)


def send_invite_email(recipient: str, invite_link: str) -> None:
    if not settings.RESEND_API_KEY:
        logger.warning("RESEND_API_KEY not set. Invite email not sent.")
        return

    payload = {
        "from": settings.RESEND_FROM_EMAIL,
        "to": [recipient],
        "subject": "You're invited to SmartAgentAI",
        "html": f"<p>You're invited. Use this link to accept:</p><p>{invite_link}</p>",
    }

    response = requests.post(
        "https://api.resend.com/emails",
        headers={"Authorization": f"Bearer {settings.RESEND_API_KEY}"},
        json=payload,
        timeout=10,
    )
    if response.status_code >= 400:
        logger.error("Resend email failed: %s", response.text)
        response.raise_for_status()


def send_contact_email(sender_email: str, name: str, message: str) -> None:
    if not settings.RESEND_API_KEY:
        logger.warning("RESEND_API_KEY not set. Contact email not sent.")
        return

    payload = {
        "from": settings.RESEND_FROM_EMAIL,
        "to": [settings.CONTACT_EMAIL],
        "subject": f"New contact form submission from {name}",
        "html": (
            f"<p><strong>Name:</strong> {name}</p>"
            f"<p><strong>Email:</strong> {sender_email}</p>"
            f"<p><strong>Message:</strong></p><p>{message}</p>"
        ),
    }

    response = requests.post(
        "https://api.resend.com/emails",
        headers={"Authorization": f"Bearer {settings.RESEND_API_KEY}"},
        json=payload,
        timeout=10,
    )
    if response.status_code >= 400:
        logger.error("Resend contact email failed: %s", response.text)
        response.raise_for_status()

