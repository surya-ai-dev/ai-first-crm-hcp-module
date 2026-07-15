from typing import Any, Dict, List, TypedDict


class AgentState(TypedDict):
    messages: List[dict]
    user_input: str
    tool_name: str
    extracted_data: Dict[str, Any]
    response: Any