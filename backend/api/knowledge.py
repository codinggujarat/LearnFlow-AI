from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from core.database import get_db
from core.security import get_current_user
from models.user import User
from models.knowledge import Collection, Note
from schemas.knowledge import CollectionCreate, CollectionOut, NoteCreate, NoteOut
from typing import List

router = APIRouter(prefix="/knowledge", tags=["knowledge"])

@router.get("/collections", response_model=List[CollectionOut])
async def get_collections(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return db.query(Collection).filter(Collection.user_id == current_user.id).all()

@router.post("/collections", response_model=CollectionOut)
async def create_collection(
    collection: CollectionCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    db_collection = Collection(**collection.model_dump(), user_id=current_user.id)
    db.add(db_collection)
    db.commit()
    db.refresh(db_collection)
    return db_collection

@router.get("/notes", response_model=List[NoteOut])
async def get_notes(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return db.query(Note).filter(Note.user_id == current_user.id).all()

@router.post("/notes", response_model=NoteOut)
async def create_note(
    note: NoteCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Verify collection belongs to user
    collection = db.query(Collection).filter(Collection.id == note.collection_id, Collection.user_id == current_user.id).first()
    if not collection:
        raise HTTPException(status_code=404, detail="Collection not found")
        
    db_note = Note(**note.model_dump(), user_id=current_user.id)
    db.add(db_note)
    db.commit()
    db.refresh(db_note)
    return db_note

@router.put("/collections/{collection_id}", response_model=CollectionOut)
async def update_collection(
    collection_id: int,
    collection_update: CollectionCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    db_collection = db.query(Collection).filter(Collection.id == collection_id, Collection.user_id == current_user.id).first()
    if not db_collection:
        raise HTTPException(status_code=404, detail="Collection not found")
    
    for key, value in collection_update.model_dump().items():
        setattr(db_collection, key, value)
    
    db.commit()
    db.refresh(db_collection)
    return db_collection

@router.delete("/collections/{collection_id}")
async def delete_collection(
    collection_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    db_collection = db.query(Collection).filter(Collection.id == collection_id, Collection.user_id == current_user.id).first()
    if not db_collection:
        raise HTTPException(status_code=404, detail="Collection not found")
    
    # Also delete associated notes
    db.query(Note).filter(Note.collection_id == collection_id).delete()
    db.delete(db_collection)
    db.commit()
    return {"message": "Collection deleted"}

@router.put("/notes/{note_id}", response_model=NoteOut)
async def update_note(
    note_id: int,
    note_update: NoteCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    db_note = db.query(Note).filter(Note.id == note_id, Note.user_id == current_user.id).first()
    if not db_note:
        raise HTTPException(status_code=404, detail="Note not found")
    
    for key, value in note_update.model_dump().items():
        setattr(db_note, key, value)
    
    db.commit()
    db.refresh(db_note)
    return db_note

@router.delete("/notes/{note_id}")
async def delete_note(
    note_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    db_note = db.query(Note).filter(Note.id == note_id, Note.user_id == current_user.id).first()
    if not db_note:
        raise HTTPException(status_code=404, detail="Note not found")
    
    db.delete(db_note)
    db.commit()
    return {"message": "Note deleted"}
