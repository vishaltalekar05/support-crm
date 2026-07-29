from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


class TicketCreate(BaseModel):
    customer_name: str
    customer_email: EmailStr
    subject: str
    description: str


class TicketUpdate(BaseModel):
    status: str
    notes: Optional[str] = None


class TicketResponse(BaseModel):
    ticket_id: str
    customer_name: str
    customer_email: EmailStr
    subject: str
    description: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True