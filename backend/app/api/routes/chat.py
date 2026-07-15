from fastapi import APIRouter

from app.graph.workflow import workflow

router = APIRouter()


@router.post("/chat")
def chat(payload: dict):

    state = {
        "messages": [],
        "user_input": payload["message"],
        "tool_name": "",
        "response": "",
        "extracted_data": payload.get("current_interaction", {}),
    }

    result = workflow.invoke(state)

    # Search returns response[]
    if (
        result["tool_name"] == "search_hcp"
        and len(result["response"]) > 0
    ):
        return {
            "tool": result["tool_name"],
            "data": result["response"][0],
            "response": result["response"],
        }

    # All other tools
    return {
        "tool": result["tool_name"],
        "data": result["extracted_data"],
        "response": result["response"],
    }