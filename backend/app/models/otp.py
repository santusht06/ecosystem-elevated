from datetime import datetime, timedelta
from beanie import Document, Indexed
from pydantic import Field, EmailStr
from app.config import settings
import random
import string


class OTPRecord(Document):
    """OTP record for email-based authentication."""

    email: Indexed(EmailStr)
    otp: str
    purpose: str = "login"  # login | verify_email
    attempts: int = 0
    max_attempts: int = 5
    is_used: bool = False
    expires_at: datetime
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "otp_records"
        indexes = [
            "email",
            "expires_at",
        ]

    @classmethod
    def generate_otp(cls, length: int = None) -> str:
        """Generate a random numeric OTP."""
        length = length or settings.OTP_LENGTH
        return "".join(random.choices(string.digits, k=length))

    @classmethod
    async def create_otp(cls, email: str, purpose: str = "login") -> "OTPRecord":
        """Create a new OTP record, invalidating any existing ones."""
        # Invalidate all existing OTPs for this email + purpose
        await cls.find(
            cls.email == email,
            cls.purpose == purpose,
            cls.is_used == False,
        ).update_many({"$set": {"is_used": True}})

        otp_code = cls.generate_otp()
        expires_at = datetime.utcnow() + timedelta(minutes=settings.OTP_EXPIRE_MINUTES)

        record = cls(
            email=email,
            otp=otp_code,
            purpose=purpose,
            expires_at=expires_at,
        )
        await record.insert()
        return record

    def is_valid(self, otp_input: str) -> tuple:
        """Verify OTP. Returns (is_valid, error_message)."""
        if self.is_used:
            return False, "This OTP has already been used."

        if datetime.utcnow() > self.expires_at:
            return False, "This OTP has expired. Please request a new one."

        if self.attempts >= self.max_attempts:
            return False, "Too many failed attempts. Please request a new OTP."

        if self.otp != otp_input:
            return False, "Invalid OTP. Please try again."

        return True, ""
