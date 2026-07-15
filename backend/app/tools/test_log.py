from app.database.session import SessionLocal
from app.tools.log_interaction import log_interaction

db = SessionLocal()

state = {
    "messages": [],
    "user_input": "Today I met Dr. Smith. We discussed Product X efficiency. The sentiment was positive and I shared brochures.",
    "tool_name": "log_interaction",
    "extracted_data": {},
    "response": "",
}

result = log_interaction(state, db)

print(result["response"])
print(result["extracted_data"])

db.close()