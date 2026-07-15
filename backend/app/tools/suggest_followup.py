from langchain_core.prompts import ChatPromptTemplate

from app.graph.state import AgentState
from app.llm.groq_client import llm

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
You are an AI CRM Assistant for Life Sciences.

Based on the interaction information,
recommend 3 professional follow-up actions.

Return concise bullet points.
""",
        ),
        (
            "human",
            "{interaction}",
        ),
    ]
)

chain = prompt | llm


def suggest_followup(state: AgentState) -> AgentState:

    response = chain.invoke(
        {
            "interaction": state["extracted_data"]
        }
    )

    state["response"] = response.content

    if "extracted_data" in state:
        state["extracted_data"]["follow_up"] = response.content

    return state