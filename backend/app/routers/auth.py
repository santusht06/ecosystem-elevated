from datetime import datetime, timedelta
from fastapi import APIRouter, HTTPException, status, Request, Depends
from app.schemas.auth import RequestOTP, VerifyOTP, TokenResponse, RefreshTokenRequest, UpdateProfile
from app.models.user import User
from app.models.otp import OTPRecord
from app.models.session import Session
from app.models.audit_log import AuditLog
from app.services.auth import (
    create_access_token,
    create_refresh_token,
    verify_refresh_token,
    get_current_user,
    user_to_dict,
)
from app.services.email import send_otp_email
from app.config import settings

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/request-otp")
async def request_otp(body: RequestOTP, request: Request):
    """
    Step 1: User enters email → Backend sends OTP.
    Creates user account if it doesn't exist (passwordless signup).
    """
    email = body.email.lower().strip()

    # Create OTP
    otp_record = await OTPRecord.create_otp(email=email, purpose="login")

    # Send OTP email
    result = await send_otp_email(to_email=email, otp=otp_record.otp)

    # In development, log the OTP (remove in production)
    if settings.APP_ENV == "development":
        print(f"🔑 OTP for {email}: {otp_record.otp}")

    return {
        "success": True,
        "message": "Verification code sent to your email.",
        "email": email,
        # Include OTP in dev mode for testing
        **({"dev_otp": otp_record.otp} if settings.APP_ENV == "development" else {}),
    }


@router.post("/verify-otp", response_model=TokenResponse)
async def verify_otp(body: VerifyOTP, request: Request):
    """
    Step 2: User enters OTP → Backend verifies → Issues JWT tokens.
    Auto-creates user on first login.
    """
    email = body.email.lower().strip()

    # Find the latest unused OTP for this email
    otp_record = await OTPRecord.find_one(
        OTPRecord.email == email,
        OTPRecord.purpose == "login",
        OTPRecord.is_used == False,
        sort=[("created_at", -1)],
    )

    if not otp_record:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No active OTP found. Please request a new one.",
        )

    # Increment attempts
    otp_record.attempts += 1
    await otp_record.save()

    # Validate OTP
    is_valid, error_msg = otp_record.is_valid(body.otp)
    if not is_valid:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=error_msg,
        )

    # Mark OTP as used
    otp_record.is_used = True
    await otp_record.save()

    # Find or create user
    user = await User.find_one(User.email == email)
    if not user:
        # Auto-register on first OTP verification
        user = User(
            email=email,
            email_verified=True,
            status="active",
        )
        await user.insert()

    # Mark email as verified
    if not user.email_verified:
        user.email_verified = True

    # Update login stats
    user.last_login = datetime.utcnow()
    user.login_count += 1
    user.update_timestamps()
    await user.save()

    # Generate tokens
    token_data = {"sub": str(user.id), "email": user.email, "role": user.role}
    access_token = create_access_token(token_data)
    refresh_token = create_refresh_token({"sub": str(user.id)})

    # Store session
    session = Session(
        user_id=str(user.id),
        refresh_token=refresh_token,
        device=request.headers.get("user-agent", ""),
        ip_address=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent", ""),
        expires_at=datetime.utcnow() + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS),
    )
    await session.insert()

    # Audit log
    await AuditLog(
        user_id=str(user.id),
        user_email=user.email,
        action="login",
        resource="auth",
        ip_address=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent", ""),
    ).insert()

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=user_to_dict(user),
    )


@router.post("/refresh")
async def refresh_token(body: RefreshTokenRequest, request: Request):
    """Refresh access token using a valid refresh token."""
    payload = verify_refresh_token(body.refresh_token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token",
        )

    # Verify session exists and is active
    session = await Session.find_one(
        Session.refresh_token == body.refresh_token,
        Session.is_active == True,
    )
    if not session:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session not found or revoked",
        )

    user = await User.get(payload["sub"])
    if not user or user.status != "active":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found or inactive",
        )

    # Rotate refresh token
    new_token_data = {"sub": str(user.id), "email": user.email, "role": user.role}
    new_access_token = create_access_token(new_token_data)
    new_refresh_token = create_refresh_token({"sub": str(user.id)})

    # Invalidate old session, create new one
    session.is_active = False
    await session.save()

    new_session = Session(
        user_id=str(user.id),
        refresh_token=new_refresh_token,
        device=request.headers.get("user-agent", ""),
        ip_address=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent", ""),
        expires_at=datetime.utcnow() + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS),
    )
    await new_session.insert()

    return {
        "access_token": new_access_token,
        "refresh_token": new_refresh_token,
        "token_type": "bearer",
        "user": user_to_dict(user),
    }


@router.post("/logout")
async def logout(request: Request, user: User = Depends(get_current_user)):
    """Logout — invalidate all sessions for this user."""
    await Session.find(
        Session.user_id == str(user.id),
        Session.is_active == True,
    ).update_many({"$set": {"is_active": False}})

    await AuditLog(
        user_id=str(user.id),
        user_email=user.email,
        action="logout",
        resource="auth",
        ip_address=request.client.host if request.client else None,
    ).insert()

    return {"success": True, "message": "Logged out successfully."}


@router.get("/me")
async def get_me(user: User = Depends(get_current_user)):
    """Get current authenticated user profile."""
    return {"user": user_to_dict(user)}


@router.patch("/me")
async def update_me(body: UpdateProfile, user: User = Depends(get_current_user)):
    """Update current user profile."""
    update_data = body.model_dump(exclude_none=True)

    if update_data:
        for key, value in update_data.items():
            setattr(user, key, value)
        user.update_timestamps()
        await user.save()

    return {"user": user_to_dict(user), "message": "Profile updated."}
