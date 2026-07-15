from app.tools.edit_interaction import edit_interaction
from app.tools.generate_summary import generate_summary
from app.tools.log_interaction import log_interaction
from app.tools.search_hcp import search_hcp
from app.tools.suggest_followup import suggest_followup

TOOLS = {
    "log_interaction": log_interaction,
    "edit_interaction": edit_interaction,
    "search_hcp": search_hcp,
    "generate_summary": generate_summary,
    "suggest_followup": suggest_followup,
}