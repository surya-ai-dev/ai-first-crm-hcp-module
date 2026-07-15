from app.database.session import SessionLocal
from app.tools.search_hcp import search_hcp

db = SessionLocal()

state = {
    "messages": [],
    "user_input": "Search Dr. Smith",
    "tool_name": "search_hcp",
    "response": "",
    "extracted_data": {},
}

result = search_hcp(state, db)

print(result["response"])

db.close()