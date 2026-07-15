from app.database.session import SessionLocal
from app.graph.workflow import graph


class CRMAgent:

    def invoke(self, user_input: str):

        db = SessionLocal()

        state = {
            "messages": [],
            "user_input": user_input,
            "tool_name": "",
            "response": "",
            "extracted_data": {},
        }

        result = graph.invoke(
            state,
            config={
                "db": db
            },
        )

        db.close()

        return result