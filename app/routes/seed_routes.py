from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.users import User
from app.models.movies import Movy
from sqlalchemy.exc import IntegrityError

seed_router = APIRouter()

@seed_router.post("/seed")
def seed_data(db: Session = Depends(get_db)):
    # Seed Users
    users = [
        User(username="Alex Chen"),
        User(username="Maria Garcia"),
        User(username="James Kim"),
        User(username="Emily Davis"),
        User(username="Michael Brown")
    ]
    for user in users:
        try:
            db.add(user)
            db.commit()
            db.refresh(user)
        except IntegrityError:
            db.rollback()  # Skip if user already exists

    # Seed Movies
    movies = [
        Movy(title="Inception", watch_status=False),
        Movy(title="The Matrix", watch_status=False),
        Movy(title="Interstellar", watch_status=False),
        Movy(title="The Shawshank Redemption", watch_status=False),
        Movy(title="Pulp Fiction", watch_status=False)
    ]
    for movie in movies:
        try:
            db.add(movie)
            db.commit()
            db.refresh(movie)
        except IntegrityError:
            db.rollback()  # Skip if movie already exists

    return {"message": "Seed data inserted successfully."}