from app.tools.suggest_followup import suggest_followup

state = {
    "messages": [],
    "tool_name": "suggest_followup",
    "user_input": "",
    "response": "",
    "extracted_data": {
        "hcp_name": "Dr. Smith",
        "interaction_type": "Meeting",
        "interaction_date": "Today",
        "topics_discussed": "Product X efficiency",
        "materials_shared": "Brochures",
        "sentiment": "Positive",
        "outcomes": "",
        "follow_up": "",
    },
}

result = suggest_followup(state)

print(result["response"])