# ARCHITECTURE.md

# AI-First CRM HCP Module – System Architecture

## Overview

The AI-First CRM HCP Module is designed as a modern full-stack application where an AI Assistant becomes the primary interface for logging Healthcare Professional (HCP) interactions.

Unlike traditional CRM systems, users never manually fill the interaction form. Instead, they communicate with an AI assistant using natural language. The AI Agent, powered by LangGraph and Groq LLMs, extracts structured information, updates the CRM form automatically, and persists the interaction in the database.

---

# System Architecture

```
                              AI-First CRM HCP Module

+--------------------------------------------------------------------------+
|                               React Frontend                             |
|--------------------------------------------------------------------------|
|                                                                          |
|  +-------------------------+     +-------------------------------+       |
|  | Interaction Details     |     | AI Assistant Chat             |       |
|  | Form (Read-Only)        |     | Natural Language Input        |       |
|  +-------------------------+     +-------------------------------+       |
|                                                                          |
+-----------------------------------+--------------------------------------+
                                    |
                                    |
                             REST API / JSON
                                    |
                                    ▼
+--------------------------------------------------------------------------+
|                             FastAPI Backend                              |
|--------------------------------------------------------------------------|
|                                                                          |
|  Authentication                                                          |
|  Request Validation                                                      |
|  API Controllers                                                         |
|  Business Services                                                       |
|                                                                          |
+-----------------------------------+--------------------------------------+
                                    |
                                    ▼
+--------------------------------------------------------------------------+
|                          LangGraph AI Agent                              |
|--------------------------------------------------------------------------|
|                                                                          |
|  Intent Detection                                                        |
|  State Management                                                        |
|  Tool Selection                                                          |
|  Workflow Execution                                                      |
|                                                                          |
+----------------------+----------------------+----------------------------+
                       |                      |
                       ▼                      ▼
                AI Tool Execution      Groq LLM
                       |              (Gemma2-9B-IT)
                       |                      |
                       +----------+-----------+
                                  |
                                  ▼
                           Structured JSON
                                  |
                                  ▼
+--------------------------------------------------------------------------+
|                          PostgreSQL / MySQL                              |
|--------------------------------------------------------------------------|
|                                                                          |
|  HCP Table                                                               |
|  Interaction Table                                                       |
|  Product Table                                                           |
|  Chat History                                                            |
|                                                                          |
+--------------------------------------------------------------------------+
```

---

# Application Flow

```
User

↓

AI Chat Interface

↓

FastAPI

↓

LangGraph Agent

↓

Determine User Intent

↓

Select Appropriate Tool

↓

Groq LLM

↓

Structured JSON

↓

Database

↓

Return Updated Interaction

↓

React Auto Updates Form
```

---

# Frontend Architecture

```
frontend/

src/

├── components/
│   ├── ChatPanel/
│   ├── InteractionForm/
│   ├── Header/
│   ├── Sidebar/
│   └── Common/
│
├── pages/
│
├── redux/
│
├── services/
│
├── hooks/
│
├── utils/
│
├── types/
│
└── App.tsx
```

## Responsibilities

### Chat Panel

- User communicates with AI
- Displays AI responses
- Shows chat history

### Interaction Form

- Displays extracted interaction details
- Automatically updated
- Read-only for users

### Redux

Stores

- Current interaction
- Chat messages
- Loading state
- Errors

---

# Backend Architecture

```
backend/

app/

├── api/
│
├── agents/
│
├── graph/
│
├── tools/
│
├── services/
│
├── llm/
│
├── database/
│
├── models/
│
├── schemas/
│
├── core/
│
└── main.py
```

---

# LangGraph Workflow

```
                  START

                     │

                     ▼

          Receive User Message

                     │

                     ▼

           Intent Detection Node

                     │

      ┌──────────────┼──────────────┐

      ▼              ▼              ▼

Log Interaction   Edit Tool     Search Tool

      │              │              │

      ├──────────────┼──────────────┤

                     ▼

         Follow-up Recommendation

                     │

                     ▼

            Meeting Summary

                     │

                     ▼

             Generate Response

                     │

                     ▼

                    END
```

---

# LangGraph Tools

## Tool 1

### Log Interaction

Purpose

Extract interaction information from natural language and populate CRM records.

---

## Tool 2

### Edit Interaction

Modify existing interaction details using conversational commands.

---

## Tool 3

### Search HCP

Retrieve Healthcare Professional information and interaction history.

---

## Tool 4

### Suggest Follow-up

Recommend next actions based on meeting outcomes.

---

## Tool 5

### Generate Summary

Generate concise meeting summaries for future reference.

---

# AI Processing Flow

```
User Prompt

↓

Groq LLM

↓

Entity Extraction

↓

Doctor Name

↓

Interaction Type

↓

Products

↓

Sentiment

↓

Follow-up

↓

Structured JSON

↓

Database
```

---

# Database Design

## HCP

```
id

name

specialization

hospital

city

created_at
```

---

## Interaction

```
id

hcp_id

interaction_date

interaction_type

summary

sentiment

materials_shared

follow_up_date

created_at
```

---

## Products

```
id

interaction_id

product_name
```

---

## Chat History

```
id

role

message

timestamp
```

---

# API Architecture

## Chat

```
POST

/api/chat
```

---

## Log Interaction

```
POST

/api/interactions
```

---

## Edit Interaction

```
PUT

/api/interactions/{id}
```

---

## Search HCP

```
GET

/api/hcp/{id}
```

---

## Follow-up

```
POST

/api/followup
```

---

## Summary

```
POST

/api/summary
```

---

# Sequence Diagram

```
User

│

│ Chat Message

▼

React

│

▼

FastAPI

│

▼

LangGraph

│

▼

Select Tool

│

▼

Groq LLM

│

▼

Structured JSON

│

▼

Database

│

▼

FastAPI

│

▼

React Updates Form
```

---

# Security Considerations

- Environment variables for API keys
- Input validation using Pydantic
- SQL injection protection using SQLAlchemy ORM
- CORS configuration
- Secure API communication
- Server-side request validation

---

# Scalability

Future improvements include:

- Multi-agent workflows
- Voice interaction logging
- OCR support
- Calendar integration
- RAG-powered HCP knowledge retrieval
- Analytics dashboard
- Authentication & Role-Based Access Control (RBAC)
- Docker deployment
- CI/CD pipeline

---

# Design Principles

The architecture follows the following principles:

- AI-First User Experience
- Modular Design
- Separation of Concerns
- Tool-Based AI Workflow
- Scalable Backend Services
- Maintainable Codebase
- Extensible LangGraph Agent Architecture

---

# Architecture Summary

The system combines React, FastAPI, LangGraph, Groq LLM, and PostgreSQL into a modular AI-powered CRM platform. Users interact only with the AI assistant, while the LangGraph agent orchestrates intelligent workflows that extract structured data, execute business logic, and automatically synchronize the CRM interaction form with the backend database.