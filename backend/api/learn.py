from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from core.database import get_db
from services.ai_service import AIService
from services.user_service import UserService
from core.security import get_current_user
from models.user import User
from pydantic import BaseModel

router = APIRouter(prefix="/learn", tags=["learn"])

class QuestionRequest(BaseModel):
    text: str
    context: str = ""

class CodeDocRequest(BaseModel):
    code: str

@router.post("/explain")
async def explain(
    request: QuestionRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not request.text.strip():
        raise HTTPException(status_code=400, detail="Query text cannot be empty")
    
    explanation = await AIService.get_explanation(request.text, request.context)
    
    # Record activity
    UserService.add_activity(db, current_user, xp_reward=20)
    
    return {"explanation": explanation}

@router.post("/documentation")
async def generate_docs(
    request: CodeDocRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not request.code.strip():
        raise HTTPException(status_code=400, detail="Code content cannot be empty")
    
    docs = await AIService.generate_code_documentation(request.code)
    
    # Record activity
    UserService.add_activity(db, current_user, xp_reward=50)
    
    return {"documentation": docs}
