# Support CRM

A Full Stack Customer Support Ticket Management System built using React, FastAPI, SQLAlchemy, and SQLite.

## Live Demo

Frontend:
https://support-crm-mocha-alpha.vercel.app

Backend API:
https://support-crm-production-bca5.up.railway.app/docs

## Features

- Create Support Ticket
- View All Tickets
- Search Tickets
- Filter Tickets by Status
- View Ticket Details
- Update Ticket Status
- REST API using FastAPI
- Responsive React Frontend
- Live Deployment using Railway & Vercel

## Tech Stack

### Frontend
- React
- Vite
- Axios
- React Router

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic

### Deployment
- Railway (Backend)
- Vercel (Frontend)

## Installation

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint |
|---------|----------|
| POST | /api/tickets |
| GET | /api/tickets |
| GET | /api/tickets/{ticket_id} |
| PUT | /api/tickets/{ticket_id} |

## Author

Vishal Talekar
