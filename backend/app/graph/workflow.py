from langgraph.graph import END, START, StateGraph

from app.graph.nodes import router_node, tool_node
from app.graph.state import AgentState

builder = StateGraph(AgentState)

builder.add_node("router", router_node)
builder.add_node("tool", tool_node)

builder.add_edge(START, "router")
builder.add_edge("router", "tool")
builder.add_edge("tool", END)

workflow = builder.compile()