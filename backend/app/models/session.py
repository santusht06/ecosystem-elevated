from datetime import datetime
from typing import Optional
from beanie import Document, Indexed
from pydantic import Field


class Session(Document):
    """User session / refresh token record."""

    user_id: str
    refresh_token: Indexed(str, unique=True)
    device: Optional[str] = None
    ip_address: Optional[str] = None
    user_agent: Optional[str] = None
    is_active: bool = True
    expires_at: datetime
    created_at: datetime = Field(default_factory=datetime.utcnow)
    last_used_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "sessions"
        indexes = [
            "user_id",
            "refresh_token",
            "is_active",
        ]
