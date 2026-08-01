from fastapi import APIRouter, HTTPException, Depends, Query
from sqlalchemy.orm import Session, selectinload
from app.database import get_db
from app.models.movies import Movy
from app.schemas.movie import MovieCreate, MovieUpdate
from app.utils.auth import get_current_user

movie_router = APIRouter()

@movie_router.get("/movies")
def get_movies(limit: int = Query(50, ge=1, le=500), offset: int = Query(0, ge=0), db: Session = Depends(get_db)):
    movies = db.query(Movy).offset(offset).limit(limit).all()
    total = db.query(Movy).count()
    return {"items": movies, "total": total}

@movie_router.get("/movies/{id}")
def get_movie(id: int, db: Session = Depends(get_db)):
    movie = db.query(Movy).filter(Movy.id == id).first()
    if not movie:
        raise HTTPException(status_code=404, detail="Not found")
    return movie

@movie_router.post("/movies", status_code=201)
def create_movie(movie_in: MovieCreate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    movie = Movy(**{k: v for k, v in movie_in.dict().items() if k in Movy.__table__.columns.keys() and k not in {'watch_status'}}, watch_status=False)
    movie.user_id = current_user.id
    db.add(movie)
    db.commit()
    db.refresh(movie)
    return movie

@movie_router.put("/movies/{id}")
def update_movie(id: int, movie_in: MovieUpdate, db: Session = Depends(get_db)):
    movie = db.query(Movy).filter(Movy.id == id).first()
    if not movie:
        raise HTTPException(status_code=404, detail="Not found")
    for key, value in movie_in.dict(exclude_unset=True).items():
        setattr(movie, key, value)
    db.commit()
    db.refresh(movie)
    return movie

@movie_router.delete("/movies/{id}", status_code=204)
def delete_movie(id: int, db: Session = Depends(get_db)):
    movie = db.query(Movy).filter(Movy.id == id).first()
    if not movie:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(movie)
    db.commit()