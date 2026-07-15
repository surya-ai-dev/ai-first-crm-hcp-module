from app.database.session import SessionLocal
from app.services.interaction_service import InteractionService

db = SessionLocal()

interaction = InteractionService.create_interaction(
    db,
    {
        "hcp_name": "Dr. Smith",
        "interaction_type": "Meeting",
        "interaction_date": "Today",
        "topics_discussed": "Product X efficiency",
        "materials_shared": "Brochures",
        "sentiment": "Positive",
        "outcomes": "",
        "follow_up": "",
    },
)

print(interaction.id)
print(interaction.hcp_name)

db.close()