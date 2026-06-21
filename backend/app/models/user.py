from datetime import datetime
from typing import Optional, List
from beanie import Document, Indexed
from pydantic import Field, EmailStr


class User(Document):
    """User model — no password, OTP-based auth."""

    email: Indexed(EmailStr, unique=True)
    name: str = ""
    phone: Optional[str] = None
    avatar: Optional[str] = None
    role: str = Field(default="customer")  # customer | admin | super_admin
    status: str = Field(default="active")  # active | suspended | deactivated
    email_verified: bool = False
    default_address_id: Optional[str] = None
    preferences: dict = Field(default_factory=lambda: {
        "newsletter": True,
        "order_updates": True,
        "promotions": False,
    })
    last_login: Optional[datetime] = None
    login_count: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "users"
        indexes = [
            "email",
            "role",
            "status",
        ]

    def update_timestamps(self):
        self.updated_at = datetime.utcnow()

    class Config:
        json_schema_extra = {
            "example": {
                "email": "user@example.com",
                "name": "John Doe",
                "role": "customer",
                "status": "active",
            }
        }
