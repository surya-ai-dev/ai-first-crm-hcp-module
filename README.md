# AI-First CRM HCP Module – Log Interaction System

An AI-powered Customer Relationship Management (CRM) module designed for Life Sciences field representatives to efficiently log Healthcare Professional (HCP) interactions using natural language. Instead of manually filling complex CRM forms, users interact with an AI Assistant that understands conversational input, extracts structured information using an LLM, and automatically populates the interaction form.

This project is built as part of a technical assessment demonstrating modern AI application development using **React**, **FastAPI**, **LangGraph**, **Groq LLM**, and **PostgreSQL/MySQL**.

---

# Problem Statement

Traditional CRM systems require field representatives to manually enter interaction details after meeting Healthcare Professionals (HCPs). This process is repetitive, time-consuming, and prone to missing or inconsistent information.

The goal of this project is to build an **AI-First CRM Interaction Module** where users describe their meeting in natural language through an AI assistant. The AI Agent analyzes the conversation, extracts relevant business information, updates the CRM form automatically, and manages interaction records using specialized AI tools.

---

# Objectives

- Build an AI-first interaction logging experience.
- Eliminate manual CRM data entry.
- Automatically extract structured information from natural language.
- Demonstrate intelligent tool orchestration using LangGraph.
- Provide an extensible architecture for future CRM automation.

---

# Core Features

## AI Chat Assistant

Users describe meetings naturally.

Example:

> "Today I met Dr. Smith. We discussed Product X. The doctor showed positive interest and I shared brochures."

The AI automatically extracts:

- HCP Name
- Interaction Type
- Date
- Discussion Topics
- Materials Shared
- Sentiment
- Follow-up Recommendations

and populates the CRM form.

---

## Automatic Form Population

The interaction form is controlled entirely by the AI Assistant.

Users are **not expected to manually fill the form**.

---

## Edit Existing Interaction

Users can modify previously extracted information using natural language.

Example:

> "Actually the doctor's name was Dr. John and the sentiment should be negative."

The AI updates only the requested fields while preserving the remaining information.

---

## LangGraph AI Agent

The backend uses LangGraph to orchestrate AI workflows.

The agent:

- Understands user intent
- Chooses the appropriate tool
- Executes business logic
- Communicates with the LLM
- Updates the CRM state

---

# LangGraph Tools

This project implements five AI tools.

| Tool | Description |
|-------|-------------|
| Log Interaction | Creates a structured CRM interaction from natural language |
| Edit Interaction | Updates existing interaction details |
| Search HCP | Retrieves HCP information and previous interactions |
| Generate Summary | Produces concise meeting summaries |
| Suggest Follow-up | Recommends next actions for sales representatives |

---

# Technology Stack

## Frontend

- React
- Redux Toolkit
- TypeScript
- Google Inter Font

## Backend

- Python
- FastAPI

## AI

- LangGraph
- Groq API
- Gemma2-9B-IT
- Llama-3.3-70B-Versatile

## Database

- PostgreSQL (recommended)
- MySQL (supported)

---

# High-Level Architecture

```
React UI
      │
      ▼
FastAPI Backend
      │
      ▼
LangGraph Agent
      │
      ▼
AI Tools
      │
      ▼
Groq LLM
      │
      ▼
PostgreSQL / MySQL
```

---

# Project Structure

```
ai-first-crm-hcp-module/

│
├── frontend/
│
├── backend/
│
├── docs/
│
├── README.md
├── ARCHITECTURE.md
├── TECH_STACK.md
├── ROADMAP.md
├── DECISIONS.md
│
└── .gitignore
```

---

# Getting Started

## Prerequisites

Before running the project, make sure you have:

- Python 3.11+
- Node.js 20+
- uv
- PostgreSQL or MySQL
- Groq API Key

---

## Backend Setup

```bash
cd backend

# Create virtual environment
uv venv

# Activate virtual environment

# Windows
.venv\Scripts\activate

# macOS/Linux
source .venv/bin/activate

# Install dependencies
uv sync

# Run FastAPI
uv run uvicorn app.main:app --reload
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## Environment Variables

Create a `.env` file inside the `backend` directory.

```env
GROQ_API_KEY=your_groq_api_key

DATABASE_URL=postgresql://username:password@localhost:5432/ai_crm

MODEL_NAME=gemma2-9b-it
```

---

## Running the Application

### Backend

```bash
uv run uvicorn app.main:app --reload
```

Backend will run at:

```
http://localhost:8000
```

### Frontend

```bash
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```