from sqlalchemy.orm import Session
from datetime import datetime
from sqlalchemy import or_
from models import Ticket


def create_ticket(db: Session, ticket):
    ticket_count = db.query(Ticket).count() + 1

    ticket_id = f"TKT-{ticket_count:03d}"

    new_ticket = Ticket(
        ticket_id=ticket_id,
        customer_name=ticket.customer_name,
        customer_email=ticket.customer_email,
        subject=ticket.subject,
        description=ticket.description,
        status="Open",
        created_at=datetime.utcnow(),
        updated_at=datetime.utcnow()
    )

    db.add(new_ticket)
    db.commit()
    db.refresh(new_ticket)

    return new_ticket

def get_all_tickets(db: Session, search: str = None, status: str = None):
    query = db.query(Ticket)

    if search:
        query = query.filter(
            or_(
                Ticket.ticket_id.ilike(f"%{search}%"),
                Ticket.customer_name.ilike(f"%{search}%"),
                Ticket.customer_email.ilike(f"%{search}%"),
                Ticket.subject.ilike(f"%{search}%"),
                Ticket.description.ilike(f"%{search}%")
            )
        )

    if status:
        query = query.filter(Ticket.status == status)

    return query.all()

def get_ticket_by_id(db: Session, ticket_id: str):
    return db.query(Ticket).filter(Ticket.ticket_id == ticket_id).first()

def update_ticket(db: Session, ticket_id: str, ticket_update):
    ticket = db.query(Ticket).filter(Ticket.ticket_id == ticket_id).first()

    if ticket:
        ticket.status = ticket_update.status
        ticket.updated_at = datetime.utcnow()

        db.commit()
        db.refresh(ticket)

    return ticket