from langchain_core.output_parsers import JsonOutputParser
from langchain_core.prompts import ChatPromptTemplate

from app.graph.state import AgentState
from app.llm.groq_client import llm
from sqlalchemy.orm import Session


parser = JsonOutputParser()

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
You are an AI CRM Assistant.

The user wants to modify an existing CRM interaction.

Current Interaction:

{current_data}

Update ONLY the fields requested by the user.

Return ONLY valid JSON.

Example:

{{
    "hcp_name":"",
    "interaction_type":"",
    "interaction_date":"",
    "topics_discussed":"",
    "materials_shared":"",
    "sentiment":"",
    "outcomes":"",
    "follow_up":""
}}

Keep every unchanged field exactly the same.
""",
        ),
        ("human", "{user_input}"),
    ]
)

chain = prompt | llm | parser


def edit_interaction(state: AgentState, db: Session = None) -> AgentState:

    current_data = state.get("extracted_data") or {}
    interaction_id = current_data.get("id", 0)

    current_data_for_prompt = {
        "hcp_name": current_data.get("hcp_name", ""),
        "interaction_type": current_data.get("interaction_type", ""),
        "interaction_date": current_data.get("interaction_date", ""),
        "topics_discussed": current_data.get("topics_discussed", ""),
        "materials_shared": current_data.get("materials_shared", ""),
        "sentiment": current_data.get("sentiment", ""),
        "outcomes": current_data.get("outcomes", ""),
        "follow_up": current_data.get("follow_up", ""),
    }

    updated = chain.invoke(
        {
            "current_data": current_data_for_prompt,
            "user_input": state["user_input"],
        }
    )
    print("========== CURRENT DATA ==========")
    print(current_data_for_prompt)

    print("========== LLM OUTPUT ==========")
    print(updated)

    # Merge updated fields from LLM, preserving the interaction id and existing non-empty values
    new_extracted = {**current_data}
    for k, v in updated.items():
        if k == "id":
            continue
        if v is not None:
            if v == "" and current_data.get(k):
                continue
            new_extracted[k] = v

    new_extracted["id"] = interaction_id

    print("========== MERGED DATA ==========")
    print(new_extracted)

    state["extracted_data"] = new_extracted
    state["response"] = "Interaction updated successfully."

    return state