from sqlalchemy.orm import Session

from app.models.interaction import Interaction


class InteractionService:

    @staticmethod
    def create_interaction(db: Session, data: dict) -> Interaction:

        interaction = Interaction(
            hcp_name=data.get("hcp_name") or "",
            interaction_type=data.get("interaction_type") or "",
            interaction_date=data.get("interaction_date") or "",
            topics_discussed=data.get("topics_discussed") or "",
            materials_shared=data.get("materials_shared") or "",
            sentiment=data.get("sentiment") or "",
            outcomes=data.get("outcomes") or "",
            follow_up=data.get("follow_up") or "",
        )

        db.add(interaction)
        db.commit()
        db.refresh(interaction)
        return interaction

    @staticmethod
    def update_interaction(
        db: Session,
        interaction_id: int,
        data: dict,
    ) -> Interaction:

        interaction = (
            db.query(Interaction)
            .filter(Interaction.id == interaction_id)
            .first()
        )

        if interaction is None:
            raise ValueError("Interaction not found")

        if data.get("hcp_name") is not None:
            interaction.hcp_name = data.get("hcp_name")
        if data.get("interaction_type") is not None:
            interaction.interaction_type = data.get("interaction_type")
        if data.get("interaction_date") is not None:
            interaction.interaction_date = data.get("interaction_date")
        if data.get("topics_discussed") is not None:
            interaction.topics_discussed = data.get("topics_discussed")
        if data.get("materials_shared") is not None:
            interaction.materials_shared = data.get("materials_shared")
        if data.get("sentiment") is not None:
            interaction.sentiment = data.get("sentiment")
        if data.get("outcomes") is not None:
            interaction.outcomes = data.get("outcomes")
        if data.get("follow_up") is not None:
            interaction.follow_up = data.get("follow_up")

        print("Saving sentiment:", interaction.sentiment)

        db.commit()
        db.refresh(interaction)

        return interaction