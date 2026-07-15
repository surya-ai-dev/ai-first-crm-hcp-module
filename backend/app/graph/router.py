from langchain_core.prompts import ChatPromptTemplate

from app.graph.state import AgentState
from app.llm.groq_client import llm


prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
You are an AI CRM Router.

Choose ONLY one tool based on these rules:
- Choose 'search_hcp' if the user wants to search or find a doctor/HCP.
- Choose 'generate_summary' if the user wants to generate a summary or summarize the interaction.
- Choose 'suggest_followup' if the user wants follow-up suggestions or recommendations.
- Choose 'edit_interaction' if the user wants to edit, change, or update an existing interaction.
- Choose 'log_interaction' if the user wants to log, record, or describe a new interaction.

Available tools:

log_interaction
edit_interaction
search_hcp
generate_summary
suggest_followup

Return ONLY the tool name.

Do not explain.
""",
        ),
        (
            "human",
            "{user_input}",
        ),
    ]
)

chain = prompt | llm


def route(state: AgentState):

    response = chain.invoke(
        {
            "user_input": state["user_input"]
        }
    )

    state["tool_name"] = response.content.strip()

    return state