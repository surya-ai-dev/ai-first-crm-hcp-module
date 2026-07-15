from app.tools.generate_summary import generate_summary

state = {
    "messages": [],
    "tool_name": "generate_summary",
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

result = generate_summary(state)

print(result["response"])