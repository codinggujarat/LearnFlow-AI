from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core.database import engine, Base
import models.user
import models.knowledge

# Create tables
Base.metadata.create_all(bind=engine)

from api.auth import router as auth_router
from api.learn import router as learn_router
from api.users import router as users_router
from api.knowledge import router as knowledge_router

app = FastAPI(
    title="LearnFlow AI API",
    description="Backend API for LearnFlow AI Learning & Productivity Platform",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/api/v1")
app.include_router(learn_router, prefix="/api/v1")
app.include_router(users_router, prefix="/api/v1")
app.include_router(knowledge_router, prefix="/api/v1")

@app.get("/")
async def root():
    return {"message": "Welcome to LearnFlow AI API", "status": "online"}
