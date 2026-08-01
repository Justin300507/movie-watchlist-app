# Movie Watchlist App

## Features

- Allows users to add movies to their watchlist with title, genre, and initial watch status.
- Enables users to rate movies they have watched.
- Allows users to mark movies as watched or not watched.
- Enables users to remove movies from their watchlist.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | FastAPI |
| Database | SQLite |
| Frontend | React + Vite |
| Auth | JWT Bearer tokens |

## Quick Start

### Prerequisites

- Python 3.11+
- Node.js 18+ (for frontend)

### Backend

```bash
cd app
pip install -r requirements.txt
uvicorn main:app --reload
```

API available at: `http://localhost:8000`
Interactive docs: `http://localhost:8000/docs`

### Frontend

```bash
npm install
npm run dev
```

Frontend at: `http://localhost:5173`

### Docker

```bash
docker build -t movie_watchlist_app .
docker run -p 8000:8000 movie_watchlist_app
```

## API Reference

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/auth/signup` | Signup |
| `POST` | `/auth/register` | Signup |
| `POST` | `/auth/login` | Login |
| `GET` | `/auth/me` | Me |
| `POST` | `/auth/logout` | Logout |
| `GET` | `/movies` | Get Movies |
| `GET` | `/movies/{id}` | Get Movie |
| `POST` | `/movies` | Create Movie |
| `PUT` | `/movies/{id}` | Update Movie |
| `DELETE` | `/movies/{id}` | Delete Movie |
| `POST` | `/seed` | Seed Data |
| `GET` | `/stats/summary` | Get Stats Summary |
| `GET` | `/stats/summary` | Get Stats Summary |
| `GET` | `/users` | Get Users |
| `GET` | `/users/{id}` | Get User |
| `POST` | `/users` | Create User |
| `PUT` | `/users/{id}` | Update User |
| `DELETE` | `/users/{id}` | Delete User |


## Database Schema

2 table(s): Movy, User

See [ARCHITECTURE.md](ARCHITECTURE.md) for full ER diagram.

## Project Structure

```
app/
├── main.py          # FastAPI entry point
├── database.py      # DB connection & session
├── models/          # SQLAlchemy ORM models
├── schemas/         # Pydantic request/response schemas
├── routes/          # API route handlers
├── services/        # Business logic
└── requirements.txt
src/                 # React frontend
```
