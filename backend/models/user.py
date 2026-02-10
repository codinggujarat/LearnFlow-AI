from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from core.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    full_name = Column(String, nullable=True)
    hashed_password = Column(String, nullable=False)
    is_active = Column(Boolean, default=True)
    is_verified = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    learning_level = Column(String, default="beginner")
    preferred_language = Column(String, default="english")
    
    # Analytics fields
    hours_learned = Column(Integer, default=0)
    topics_completed = Column(Integer, default=0)
    current_level = Column(Integer, default=1)
    daily_streak = Column(Integer, default=0)
    
    collections = relationship("Collection", back_populates="user")
    notes = relationship("Note", back_populates="user")
    
    # Gamification fields
    xp = Column(Integer, default=0)
    achievements = Column(String, default="[]") # JSON string of achievement IDs
    contribution_data = Column(String, default="{}") # JSON string of {date: count}
    recommendations = Column(String, default="[]") # JSON string of recommended tracks
    certificates = Column(String, default="[]") # JSON string of certificates
