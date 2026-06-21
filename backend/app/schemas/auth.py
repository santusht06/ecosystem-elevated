from pydantic import BaseModel, EmailStr
from typing import Optional


class RequestOTP(BaseModel):
    """Request OTP — user enters email."""
    email: EmailStr


class VerifyOTP(BaseModel):
    """Verify OTP — user enters email + OTP code."""
    email: EmailStr
    otp: str


class TokenResponse(BaseModel):
    """JWT token pair response."""
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: dict


class RefreshTokenRequest(BaseModel):
    """Refresh token request."""
    refresh_token: str


class UserResponse(BaseModel):
    """Public user data response."""
    id: str
    email: str
    name: str
    phone: Optional[str] = None
    avatar: Optional[str] = None
    role: str
    email_verified: bool
    created_at: str


class UpdateProfile(BaseModel):
    """Update user profile."""
    name: Optional[str] = None
    phone: Optional[str] = None
    avatar: Optional[str] = None
    preferences: Optional[dict] = None
