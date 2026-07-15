from fastapi import APIRouter, HTTPException

from app.database.session import SessionLocal
from app.services.interaction_service import InteractionService

router = APIRouter()


@router.put("/interactions/{interaction_id}")
def update_interaction(interaction_id: int, payload: dict):

    db = SessionLocal()

    try:
        interaction = InteractionService.update_interaction(
            db,
            interaction_id,
            payload,
        )

        return {
            "message": "Interaction updated successfully.",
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

    except ValueError:
        raise HTTPException(status_code=404, detail="Interaction not found")

    finally:
        db.close()