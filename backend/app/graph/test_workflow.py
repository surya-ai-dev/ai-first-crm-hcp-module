from app.graph.workflow import workflow

state = {
    "messages": [],
    "user_input": "Search Dr. Smith",
    "tool_name": "",
    "response": "",
    "extracted_data": {},
}

result = workflow.invoke(state)

print("\nSelected Tool:")
print(result["tool_name"])

print("\nResponse:")
print(result["response"])