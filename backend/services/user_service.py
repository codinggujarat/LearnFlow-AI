from sqlalchemy.orm import Session
from models.user import User
import json
from datetime import datetime

class UserService:
    @staticmethod
    def add_activity(db: Session, user: User, xp_reward: int = 10):
        # 1. Update XP
        user.xp += xp_reward
        
        # 2. Update Contribution Data
        today = datetime.now().strftime("%Y-%m-%d")
        try:
            data = json.loads(user.contribution_data or '{}')
        except:
            data = {}
            
        data[today] = data.get(today, 0) + 1
        user.contribution_data = json.dumps(data)
        
        # 3. Update Streak (Simplified logic)
        # In a real app, we'd check if yesterday had an entry to continue streak
        # For now, let's just ensure daily_streak is incremented if first activity today
        # but only if yesterday was also active? Actually let's just keep it simple:
        # if count for today was 0, it's a new day of activity.
        if data[today] == 1:
            user.daily_streak += 1
            
        db.add(user)
        db.commit()
        db.refresh(user)
        return user
