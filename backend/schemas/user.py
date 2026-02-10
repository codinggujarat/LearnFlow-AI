from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    learning_level: Optional[str] = "beginner"
    preferred_language: Optional[str] = "english"
    hours_learned: Optional[float] = 0.0
    topics_completed: Optional[int] = 0
    current_level: Optional[int] = 1
    daily_streak: Optional[int] = 0
    xp: Optional[int] = 0
    achievements: Optional[str] = "[]"
    contribution_data: Optional[str] = "{}"
    recommendations: Optional[str] = "[]"
    certificates: Optional[str] = "[]"

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    full_name: Optional[str] = None
    password: Optional[str] = None
    learning_level: Optional[str] = None
    preferred_language: Optional[str] = None

class UserPasswordUpdate(BaseModel):
    old_password: str
    new_password: str

class UserOut(UserBase):
    id: int
    is_active: bool
    is_verified: bool
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
