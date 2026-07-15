from sqlalchemy.orm import Session

from app.graph.state import AgentState
from app.models.interaction import Interaction
import re


def search_hcp(state: AgentState, db: Session) -> AgentState:
    """
    Search previous interactions by HCP name.
    """

    user_input = state["user_input"]

    match = re.search(r"dr\.?\s+[a-zA-Z]+", user_input, re.IGNORECASE)

    if match:
        hcp_name = match.group(0)
    else:
        hcp_name = user_input

    print(f"Extracted HCP Name: {repr(hcp_name)}")
    interactions = (
        db.query(Interaction)
        .filter(Interaction.hcp_name.ilike(f"%{hcp_name}%"))
        .all()
    )
    print(f"Found {len(interactions)} interactions")

    results = []

    for interaction in interactions:
        results.append(
            {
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
        )

    # Return a graceful feedback response when no records are found
    if len(results) == 0:
        results.append(
            {
                "id": 0,
                "hcp_name": "No interactions found",
                "interaction_type": "",
                "interaction_date": "",
                "topics_discussed": "",
                "materials_shared": "",
                "sentiment": "",
                "outcomes": "",
                "follow_up": "",
            }
        )

    state["response"] = results

    return state