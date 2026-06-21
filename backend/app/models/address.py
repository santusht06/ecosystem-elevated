from datetime import datetime
from typing import Optional
from beanie import Document
from pydantic import Field


class Address(Document):
    """Shipping/billing address."""

    user_id: str
    label: str = "Home"  # Home | Work | Other
    name: str
    phone: str
    line1: str
    line2: Optional[str] = None
    city: str
    state: str
    zip_code: str
    country: str = "US"
    is_default: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "addresses"
        indexes = [
            "user_id",
        ]
