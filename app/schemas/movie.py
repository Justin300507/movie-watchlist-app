from typing import Optional
from pydantic import BaseModel, Field

class MovieCreate(BaseModel):
    model_config = {"from_attributes": True}
    title: str = Field(min_length=1)
    genre: str = Field(min_length=1)
    watch_status: bool
    rating: int = None

class MovieUpdate(BaseModel):
    model_config = {"from_attributes": True}
    title: Optional[str] = Field(None, min_length=1)
    genre: Optional[str] = Field(None, min_length=1)
    watch_status: Optional[bool] = None
    rating: Optional[int] = None

class MovieResponse(BaseModel):
    id: int
    title: Optional[str] = None
    genre: Optional[str] = None
    watch_status: Optional[bool] = None
    rating: int = None

    class Config:
        from_attributes = True