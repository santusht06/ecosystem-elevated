from datetime import datetime
from beanie import Document, Indexed
from pydantic import Field, EmailStr


class NewsletterSubscriber(Document):
    """Newsletter subscriber."""

    email: Indexed(EmailStr, unique=True)
    name: str = ""
    status: str = "active"  # active | unsubscribed
    source: str = "website"  # website | checkout | footer | popup
    subscribed_at: datetime = Field(default_factory=datetime.utcnow)
    unsubscribed_at: datetime = None

    class Settings:
        name = "newsletter_subscribers"
        indexes = [
            "email",
            "status",
        ]
