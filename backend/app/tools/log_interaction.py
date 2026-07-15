from langchain_core.output_parsers import JsonOutputParser
from langchain_core.prompts import ChatPromptTemplate
from sqlalchemy.orm import Session

from app.graph.state import AgentState
from app.llm.groq_client import llm

parser = JsonOutputParser()

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
You are an AI CRM Assistant.

Extract structured CRM interaction details from the user's natural language description.

Return ONLY valid JSON with these fields:
- hcp_name: Name of the doctor/HCP (e.g. Dr. Smith)
- interaction_type: Type of meeting (e.g. Visit, Call, Email, Meeting)
- interaction_date: Date of the interaction (e.g. Today, Yesterday, or a specific date)
- topics_discussed: Summary of the topics discussed
- materials_shared: Any brochures, samples, or materials shared
- sentiment: Sentiment of the interaction (e.g. Positive, Neutral, Negative)
- outcomes: Key meeting outcomes
- follow_up: Planned follow-up actions

Example Output:
{{
    "hcp_name": "Dr. Smith",
    "interaction_type": "Meeting",
    "interaction_date": "Today",
    "topics_discussed": "Product X efficiency",
    "materials_shared": "Brochures",
    "sentiment": "Positive",
    "outcomes": "Doctor showed positive interest",
    "follow_up": "Send clinical trials paper next week"
}}
""",
        ),
        ("human", "{user_input}"),
    ]
)

chain = prompt | llm | parser


def log_interaction(state: AgentState, db: Session = None) -> AgentState:

    extracted = chain.invoke(
        {
            "user_input": state["user_input"]
        }
    )

    # Add ID for new interactions
    extracted["id"] = 0

    state["extracted_data"] = extracted

    state["response"] = "Interaction extracted successfully."

    return state