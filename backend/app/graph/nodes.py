from app.graph.router import route
from app.tools.registry import TOOLS


def router_node(state):
    """
    AI Router
    """
    state = route(state)
    
    # If an existing interaction is loaded (id > 0), redirect log_interaction to edit_interaction
    if state.get("extracted_data", {}).get("id", 0) > 0 and state.get("tool_name") == "log_interaction":
        state["tool_name"] = "edit_interaction"
        
    return state


def tool_node(state):
    """
    Execute selected tool
    """

    tool_name = state["tool_name"]

    tool = TOOLS.get(tool_name)

    if tool is None:
        state["response"] = f"Unknown tool: {tool_name}"
        return state

    # Database tools
    if tool_name in [
        "log_interaction",
        "edit_interaction",
        "search_hcp",
    ]:
        from app.database.session import SessionLocal

        db = SessionLocal()

        try:
            result = tool(state, db)
        finally:
            db.close()

        return result

    # LLM-only tools
    return tool(state)