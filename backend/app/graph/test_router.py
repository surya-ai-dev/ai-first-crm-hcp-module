from app.graph.router import route

state = {
    "messages": [],
    "user_input": "Search Dr. Smith",
    "tool_name": "",
    "response": "",
    "extracted_data": {},
}

result = route(state)

print(result["tool_name"])