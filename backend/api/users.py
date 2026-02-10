from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from core.database import get_db
from core.security import get_current_user, verify_password, get_password_hash
from models.user import User
from schemas.user import UserOut, UserUpdate, UserPasswordUpdate
from services.ai_service import AIService

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/me", response_model=UserOut)
async def read_user_me(current_user: User = Depends(get_current_user)):
    return current_user

@router.put("/me", response_model=UserOut)
async def update_user_me(
    user_in: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user_in.email is not None:
        current_user.email = user_in.email
    if user_in.full_name is not None:
        current_user.full_name = user_in.full_name
    if user_in.learning_level is not None:
        current_user.learning_level = user_in.learning_level
    if user_in.preferred_language is not None:
        current_user.preferred_language = user_in.preferred_language
    
    db.add(current_user)
    db.commit()
    db.refresh(current_user)
    return current_user

@router.get("/leaderboard", response_model=list[UserOut])
async def get_leaderboard(db: Session = Depends(get_db)):
    # Sort users by XP descending
    users = db.query(User).order_by(User.xp.desc()).limit(10).all()
    return users

@router.post("/me/recommendations", response_model=UserOut)
async def update_recommendations(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    import uuid
    random_id = str(uuid.uuid4())[:8]
    profile = f"Level: {current_user.learning_level}, Lang: {current_user.preferred_language}, Current Level: {current_user.current_level}, Streak: {current_user.daily_streak}, SessionID: {random_id}"
    recommendations_json = await AIService.get_recommendations(profile)
    current_user.recommendations = recommendations_json
    db.add(current_user)
    db.commit()
    db.refresh(current_user)
    return current_user

@router.post("/me/password", response_model=dict)
async def change_password(
    password_data: UserPasswordUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    from fastapi import HTTPException, status
    if not verify_password(password_data.old_password, current_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect old password"
        )
    
    current_user.hashed_password = get_password_hash(password_data.new_password)
    db.add(current_user)
    db.commit()
    return {"message": "Password updated successfully"}

@router.delete("/me", response_model=dict)
async def delete_user(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    db.delete(current_user)
    db.commit()
    return {"message": "Account deleted successfully"}
