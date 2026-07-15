from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes.update_interaction import router as update_router

from app.api.routes.chat import router as chat_router
from app.api.routes.interactions import router as interaction_router

app = FastAPI(title="AI First CRM API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router, prefix="/api")
app.include_router(interaction_router, prefix="/api")
app.include_router(update_router, prefix="/api")


@app.get("/")
def root():
    return {
        "message": "AI First CRM Backend Running 🚀"
    }