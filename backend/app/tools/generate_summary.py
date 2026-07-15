from langchain_core.prompts import ChatPromptTemplate

from app.graph.state import AgentState
from app.llm.groq_client import llm

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
You are an AI CRM assistant.

Generate a professional CRM meeting summary.

Use the provided interaction data.

Keep it under 120 words.
""",
        ),
        (
            "human",
            "{interaction}"
        ),
    ]
)

chain = prompt | llm


def generate_summary(state: AgentState) -> AgentState:

    response = chain.invoke(
        {
            "interaction": state["extracted_data"]
        }
    )

    state["response"] = response.content

    if "extracted_data" in state:
        state["extracted_data"]["outcomes"] = response.content

    return state