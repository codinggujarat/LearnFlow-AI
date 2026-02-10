from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class NoteBase(BaseModel):
    title: str
    content: str

class NoteCreate(NoteBase):
    collection_id: int

class NoteOut(NoteBase):
    id: int
    created_at: datetime
    collection_id: int
    user_id: int

    class Config:
        from_attributes = True

class CollectionBase(BaseModel):
    title: str
    description: Optional[str] = None

class CollectionCreate(CollectionBase):
    pass

class CollectionOut(CollectionBase):
    id: int
    created_at: datetime
    user_id: int
    notes: List[NoteOut] = []

    class Config:
        from_attributes = True
