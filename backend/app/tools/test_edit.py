from app.tools.edit_interaction import edit_interaction

state = {
    "messages": [],
    "tool_name": "edit_interaction",
    "user_input": "Actually the doctor's name was Dr. John and the sentiment was negative.",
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

result = edit_interaction(state)

print(result["extracted_data"])