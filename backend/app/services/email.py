import resend
from app.config import settings


def init_resend():
    """Initialize Resend SDK."""
    resend.api_key = settings.RESEND_API_KEY


async def send_otp_email(to_email: str, otp: str, purpose: str = "login"):
    """Send OTP code via email using Resend."""
    init_resend()

    subject = "Your AURA verification code"
    if purpose == "login":
        subject = "Sign in to AURA"

    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin:0;padding:0;background-color:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,'Inter','Segoe UI',Roboto,sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;margin:40px auto;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 2px 20px rgba(0,0,0,0.04);">
            <tr>
                <td style="padding:40px 40px 24px;text-align:center;">
                    <div style="font-size:13px;letter-spacing:4px;font-weight:600;color:#1d1d1f;margin-bottom:24px;">AURA</div>
                    <div style="width:40px;height:1px;background:#d2d2d7;margin:0 auto 24px;"></div>
                    <h1 style="font-size:20px;font-weight:400;color:#1d1d1f;margin:0 0 8px;letter-spacing:-0.2px;">
                        Your verification code
                    </h1>
                    <p style="font-size:13px;color:#86868b;margin:0 0 32px;line-height:1.5;">
                        Enter this code to sign in to your AURA account.
                    </p>
                </td>
            </tr>
            <tr>
                <td style="padding:0 40px;text-align:center;">
                    <div style="font-size:36px;font-weight:600;letter-spacing:12px;color:#1d1d1f;background:#f5f5f7;border-radius:12px;padding:20px;margin-bottom:24px;">
                        {otp}
                    </div>
                </td>
            </tr>
            <tr>
                <td style="padding:0 40px 40px;text-align:center;">
                    <p style="font-size:11px;color:#86868b;margin:0;line-height:1.6;">
                        This code expires in {settings.OTP_EXPIRE_MINUTES} minutes.<br>
                        If you didn't request this code, you can safely ignore this email.
                    </p>
                    <div style="width:40px;height:1px;background:#d2d2d7;margin:32px auto 16px;"></div>
                    <p style="font-size:10px;color:#c1c1c1;margin:0;letter-spacing:2px;">
                        AURA — Premium Apple Accessories
                    </p>
                </td>
            </tr>
        </table>
    </body>
    </html>
    """

    try:
        params = {
            "from": f"AURA <{settings.FROM_EMAIL}>",
            "to": [to_email],
            "subject": subject,
            "html": html_content,
        }
        email = resend.Emails.send(params)
        return {"success": True, "id": email.get("id")}
    except Exception as e:
        print(f"❌ Email send error: {e}")
        return {"success": False, "error": str(e)}


async def send_order_confirmation_email(to_email: str, order_data: dict):
    """Send order confirmation email."""
    init_resend()

    order_number = order_data.get("order_number", "N/A")
    total = order_data.get("total", 0)
    items = order_data.get("items", [])

    items_html = ""
    for item in items:
        items_html += f"""
        <tr>
            <td style="padding:8px 0;font-size:13px;color:#1d1d1f;border-bottom:1px solid #f5f5f7;">
                {item.get('name', '')} × {item.get('quantity', 1)}
            </td>
            <td style="padding:8px 0;font-size:13px;color:#1d1d1f;text-align:right;border-bottom:1px solid #f5f5f7;">
                ${item.get('price', 0) * item.get('quantity', 1):.2f}
            </td>
        </tr>
        """

    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="margin:0;padding:0;background-color:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,'Inter',sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;margin:40px auto;background:#ffffff;border-radius:16px;overflow:hidden;">
            <tr>
                <td style="padding:40px 40px 24px;text-align:center;">
                    <div style="font-size:13px;letter-spacing:4px;font-weight:600;color:#1d1d1f;margin-bottom:24px;">AURA</div>
                    <h1 style="font-size:20px;font-weight:400;color:#1d1d1f;margin:0 0 8px;">Order Confirmed</h1>
                    <p style="font-size:13px;color:#86868b;">Order #{order_number}</p>
                </td>
            </tr>
            <tr>
                <td style="padding:0 40px 24px;">
                    <table width="100%">{items_html}</table>
                    <div style="margin-top:16px;text-align:right;font-size:15px;font-weight:600;color:#1d1d1f;">
                        Total: ${total:.2f}
                    </div>
                </td>
            </tr>
            <tr>
                <td style="padding:0 40px 40px;text-align:center;">
                    <a href="{settings.FRONTEND_URL}/orders" style="display:inline-block;background:#0066cc;color:#fff;padding:12px 32px;border-radius:980px;font-size:13px;text-decoration:none;">
                        View Order
                    </a>
                </td>
            </tr>
        </table>
    </body>
    </html>
    """

    try:
        params = {
            "from": f"AURA <{settings.FROM_EMAIL}>",
            "to": [to_email],
            "subject": f"Order Confirmed — #{order_number}",
            "html": html_content,
        }
        resend.Emails.send(params)
    except Exception as e:
        print(f"❌ Order email error: {e}")
