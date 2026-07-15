# DECISIONS.md

# AI-First CRM HCP Module – Engineering Decisions

## Purpose

This document records the key architectural and engineering decisions made during the development of the AI-First CRM HCP Module. Each decision is based on the assignment requirements, scalability, maintainability, and modern AI application development practices.

---

# Decision 1 – AI-First User Experience

## Decision

The application follows an AI-first interaction model where users communicate with an AI Assistant instead of manually filling CRM forms.

## Why?

The assignment explicitly requires that the left-side interaction form must **not** be manually edited. All interaction details should be extracted from natural language through the AI assistant.

## Benefits

- Faster interaction logging
- Reduced manual data entry
- Better user experience
- Consistent structured data

---

# Decision 2 – LangGraph as the AI Orchestrator

## Decision

LangGraph is used as the central AI orchestration framework.

## Why?

The assignment mandates LangGraph.

Instead of directly calling the LLM, LangGraph manages:

- Conversation state
- Intent detection
- Tool routing
- Workflow execution

## Benefits

- Modular AI workflows
- Easy to extend
- Better separation of responsibilities

---

# Decision 3 – Tool-Based Agent Architecture

## Decision

The AI Agent is implemented using specialized tools instead of a single monolithic workflow.

## Selected Tools

- Log Interaction
- Edit Interaction
- Search HCP
- Generate Summary
- Suggest Follow-up

## Why?

Each tool performs a single responsibility, making the system easier to maintain and extend.

---

# Decision 4 – FastAPI for Backend Development

## Decision

FastAPI is selected for backend services.

## Why?

- High performance
- Native async support
- Automatic API documentation
- Excellent integration with AI libraries

---

# Decision 5 – React with Redux

## Decision

React is used for the frontend with Redux Toolkit for state management.

## Why?

The AI Chat and Interaction Form share the same application state.

Redux provides:

- Predictable state management
- Automatic UI synchronization
- Simplified data flow

---

# Decision 6 – Groq LLM

## Decision

Groq Gemma2-9B-IT is used as the primary LLM.

Llama-3.3-70B-Versatile is supported as an alternative.

## Why?

- Assignment requirement
- Fast inference
- Reliable structured output
- Good instruction following

---

# Decision 7 – Structured JSON Responses

## Decision

The AI always returns structured JSON instead of free-form text.

Example:

```json
{
  "hcp_name": "Dr. Smith",
  "interaction_type": "Visit",
  "sentiment": "Positive"
}
```

## Why?

Structured responses are easier to validate, store, and render in the CRM form.

---

# Decision 8 – Automatic Form Population

## Decision

The interaction form is treated as a read-only view.

Users never edit it directly.

## Why?

This aligns with the assignment requirement and ensures the AI remains the primary interface.

---

# Decision 9 – PostgreSQL as the Primary Database

## Decision

PostgreSQL is selected as the primary relational database.

MySQL remains a supported alternative.

## Why?

- Strong relational capabilities
- ACID compliance
- Scalability
- JSON support

---

# Decision 10 – SQLAlchemy ORM

## Decision

SQLAlchemy is used for database interactions.

## Why?

- Database abstraction
- Cleaner code
- Easier maintenance
- ORM relationships

---

# Decision 11 – Pydantic Validation

## Decision

All incoming and outgoing API data is validated using Pydantic.

## Why?

- Type safety
- Automatic validation
- Better error handling

---

# Decision 12 – Modern Python Tooling

## Decision

The project uses **uv** for dependency and environment management.

## Why?

- Faster dependency installation
- Reproducible environments
- Lock file support
- Modern Python workflow

---

# Decision 13 – Modular Project Structure

## Decision

The project is organized into independent modules.

```
frontend/

backend/
    api/
    agents/
    graph/
    tools/
    services/
    database/
    models/
    schemas/
```

## Why?

- Easier maintenance
- Better scalability
- Clear separation of concerns

---

# Decision 14 – AI Tool Routing

## Decision

A single AI endpoint is exposed to the frontend.

```
POST /api/v1/chat
```

The LangGraph agent decides which tool to execute based on the user's request.

## Why?

This keeps the frontend simple while allowing the backend to intelligently route requests.

---

# Decision 15 – Scalable Architecture

## Decision

The system is designed to support future enhancements without major architectural changes.

Possible future additions include:

- Voice interaction logging
- OCR for business cards
- Calendar integration
- Email generation
- RAG-powered HCP knowledge search
- Multi-agent workflows
- Authentication and role-based access

---

# Trade-offs

| Decision | Benefit | Trade-off |
|----------|---------|-----------|
| AI-first interaction | Better user experience | Higher AI dependency |
| LangGraph orchestration | Modular workflows | Additional implementation complexity |
| Structured JSON output | Reliable data handling | Requires prompt engineering |
| Redux state management | Predictable UI updates | Slightly more boilerplate |
| PostgreSQL | Strong relational model | Requires database setup |

---

# Summary

The architectural decisions made in this project prioritize an AI-first user experience, modular system design, and maintainable code. LangGraph serves as the orchestration layer, Groq LLM provides natural language understanding, FastAPI exposes backend services, React delivers the user interface, and PostgreSQL ensures reliable data persistence. Together, these technologies create a scalable foundation for an intelligent CRM system that aligns with the assignment requirements.