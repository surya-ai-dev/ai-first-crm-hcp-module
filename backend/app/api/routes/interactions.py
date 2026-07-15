from fastapi import APIRouter

from app.database.session import SessionLocal
from app.services.interaction_service import InteractionService

router = APIRouter()


@router.post("/interactions")
def create_interaction(payload: dict):
    db = SessionLocal()

    try:
        interaction = InteractionService.create_interaction(
            db,
            payload,
        )

        return {
            "message": "Interaction saved successfully",
            "data": {
                "id": interaction.id,
                "hcp_name": interaction.hcp_name,
                "interaction_type": interaction.interaction_type,
                "interaction_date": interaction.interaction_date,
                "topics_discussed": interaction.topics_discussed,
                "materials_shared": interaction.materials_shared,
                "sentiment": interaction.sentiment,
                "outcomes": interaction.outcomes,
                "follow_up": interaction.follow_up,
            }
        }

    finally:
        db.close()