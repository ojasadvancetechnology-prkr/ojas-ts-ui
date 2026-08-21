from fastapi import FastAPI, APIRouter, HTTPException, Request, status
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List
import uuid
from datetime import datetime, timezone
from html import escape
import requests


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


class ContactEnquiry(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    company: str = Field(default="", max_length=160)
    email: EmailStr
    phone: str = Field(default="", max_length=50)
    subject: str = Field(min_length=1, max_length=160)
    message: str = Field(min_length=1, max_length=5000)


def enquiry_html(enquiry: ContactEnquiry) -> str:
    rows = [
        ("Name", enquiry.name),
        ("Company", enquiry.company or "Not provided"),
        ("Email", enquiry.email),
        ("Phone", enquiry.phone or "Not provided"),
        ("Interest", enquiry.subject),
    ]
    details = "".join(
        f"<tr><th align='left' style='padding:6px 12px 6px 0'>{escape(label)}</th>"
        f"<td style='padding:6px 0'>{escape(str(value))}</td></tr>"
        for label, value in rows
    )
    return (
        "<h2>New OJAS website enquiry</h2>"
        f"<table>{details}</table>"
        f"<h3>Message</h3><p style='white-space:pre-wrap'>{escape(enquiry.message)}</p>"
    )

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


@api_router.post("/contact", status_code=status.HTTP_202_ACCEPTED)
def send_contact_enquiry(enquiry: ContactEnquiry, request: Request):
    """Deliver a website enquiry through Resend without exposing the API key."""
    api_key = os.getenv("RESEND_API_KEY")
    from_email = os.getenv("RESEND_FROM_EMAIL")
    to_email = os.getenv("RESEND_TO_EMAIL")
    if not all((api_key, from_email, to_email)):
        logger.error("Resend is not configured: RESEND_API_KEY, RESEND_FROM_EMAIL and RESEND_TO_EMAIL are required")
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Email service is not configured")

    payload = {
        "from": from_email,
        "to": [to_email],
        "reply_to": str(enquiry.email),
        "subject": f"Website enquiry: {enquiry.subject}",
        "html": enquiry_html(enquiry),
        "text": (
            f"New OJAS website enquiry\n\nName: {enquiry.name}\nCompany: {enquiry.company or 'Not provided'}"
            f"\nEmail: {enquiry.email}\nPhone: {enquiry.phone or 'Not provided'}\nInterest: {enquiry.subject}"
            f"\n\nMessage:\n{enquiry.message}"
        ),
    }
    try:
        response = requests.post(
            "https://api.resend.com/emails",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
                "User-Agent": "ojas-website/1.0",
            },
            json=payload,
            timeout=10,
        )
        response.raise_for_status()
    except requests.RequestException:
        logger.exception("Resend could not deliver a contact enquiry from %s", request.client.host if request.client else "unknown")
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail="Unable to send your enquiry right now")

    return {"message": "Enquiry sent"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
