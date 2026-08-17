# UniHack Product Intelligence Engine

# Frontend, Backend Flow & Technology Stack

**Version:** 1.0\
**Purpose:** Hackathon implementation blueprint

------------------------------------------------------------------------

# 1. Recommended Technology Stack

## 1.1 Stack Overview

  -----------------------------------------------------------------------
  Layer                   Technology              Purpose
  ----------------------- ----------------------- -----------------------
  Frontend                React + TypeScript      Interactive web
                                                  dashboard

  Build Tool              Vite                    Fast development/build

  Styling                 Tailwind CSS            Modern responsive UI

  UI Components           shadcn/ui               Professional dashboard
                                                  components

  Icons                   Lucide React            Consistent icons

  Charts                  Recharts                Metrics and analytics

  State                   Zustand                 Lightweight global
                                                  state

  API Client              Axios                   Backend communication

  Backend                 FastAPI                 REST API + AI pipeline
                                                  integration

  Language                Python 3.11+            AI/data processing

  Validation              Pydantic                Typed request/response
                                                  schemas

  Data Processing         Pandas                  CSV/XLSX processing

  Excel                   OpenPyXL                Excel file handling

  Agent Framework         LangGraph               Multi-agent
                                                  orchestration

  LLM                     Gemini / compatible LLM Classification,
                                                  extraction, generation

  RAG                     LangChain               Retrieval pipeline

  Embeddings              Gemini Embeddings /     Semantic search
                          compatible model        

  Vector DB               ChromaDB                RAG vector storage

  Database                PostgreSQL              Production structured
                                                  data

  MVP Database            SQLite                  Local hackathon
                                                  development

  ORM                     SQLAlchemy              Database access

  Background Jobs         Celery + Redis          Async batch processing

  HTTP Client             httpx                   Async external requests

  Web Scraping            BeautifulSoup /         Evidence collection
                          Playwright              where permitted

  Auth                    JWT                     User authentication

  Testing                 Pytest + Vitest         Backend/frontend tests

  API Documentation       Swagger / OpenAPI       API exploration

  Containerization        Docker                  Reproducible deployment

  Version Control         Git + GitHub            Source control

  Deployment              Render / Railway / AWS  Cloud deployment
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 2. Technology Stack Architecture

``` mermaid
flowchart TB

    subgraph FRONTEND["Frontend"]
        REACT[React]
        TS[TypeScript]
        VITE[Vite]
        TAILWIND[Tailwind CSS]
        SHADCN[shadcn/ui]
        ZUSTAND[Zustand]
        AXIOS[Axios]
        RECHARTS[Recharts]
    end

    subgraph BACKEND["Backend"]
        FASTAPI[FastAPI]
        PYTHON[Python]
        PYDANTIC[Pydantic]
        SQLALCHEMY[SQLAlchemy]
    end

    subgraph AI["AI / Agent Layer"]
        LANGGRAPH[LangGraph]
        LANGCHAIN[LangChain]
        LLM[Gemini / LLM]
        EMB[Embeddings]
        CHROMA[ChromaDB]
    end

    subgraph DATA["Data Layer"]
        PANDAS[Pandas]
        OPENPYXL[OpenPyXL]
        POSTGRES[(PostgreSQL)]
        REDIS[(Redis)]
    end

    REACT --> FASTAPI
    AXIOS --> FASTAPI

    FASTAPI --> LANGGRAPH
    LANGGRAPH --> LANGCHAIN
    LANGCHAIN --> LLM
    LANGCHAIN --> EMB
    EMB --> CHROMA

    FASTAPI --> PANDAS
    FASTAPI --> SQLALCHEMY
    SQLALCHEMY --> POSTGRES
    FASTAPI --> REDIS
```

------------------------------------------------------------------------

# 3. Why This Stack?

## React + TypeScript

Use React because:

-   Component-based UI
-   Fast development
-   Large ecosystem
-   Easy dashboard creation
-   Good for interactive review screens

TypeScript gives:

-   Type safety
-   Better API integration
-   Better maintainability
-   Fewer runtime errors

------------------------------------------------------------------------

## FastAPI

FastAPI is the backend framework.

It is ideal because:

``` text
React
  ↓
REST API
  ↓
FastAPI
  ↓
Python AI/Data ecosystem
```

Python allows direct integration with:

-   Pandas
-   LangChain
-   LangGraph
-   Gemini
-   ChromaDB
-   SQLAlchemy
-   OpenPyXL

------------------------------------------------------------------------

# 4. Frontend Architecture

``` mermaid
flowchart TB

    APP[React App]

    APP --> ROUTER[React Router]

    ROUTER --> LOGIN[Login]
    ROUTER --> DASH[Dashboard]
    ROUTER --> UPLOAD[Upload]
    ROUTER --> JOBS[Processing Jobs]
    ROUTER --> PRODUCTS[Products]
    ROUTER --> REVIEW[Review Queue]
    ROUTER --> METRICS[Evaluation]
    ROUTER --> SETTINGS[Settings]

    DASH --> STORE[Zustand Store]
    JOBS --> STORE
    PRODUCTS --> STORE
    REVIEW --> STORE
    METRICS --> STORE

    STORE --> API[Axios API Client]

    API --> BACKEND[FastAPI Backend]
```

------------------------------------------------------------------------

# 5. Frontend User Flow

``` text
LOGIN
  ↓
DASHBOARD
  ↓
UPLOAD DATASET
  ↓
CREATE PROCESSING JOB
  ↓
PROCESSING MONITOR
  ↓
VIEW PRODUCTS
  ↓
FILTER / SEARCH
  ↓
OPEN PRODUCT
  ↓
VIEW AI ENRICHMENT
  ↓
REVIEW LOW-CONFIDENCE FIELDS
  ↓
ACCEPT / EDIT / REJECT
  ↓
FINALIZE
  ↓
EXPORT 252-COLUMN FILE
  ↓
VIEW QUALITY REPORT
```

------------------------------------------------------------------------

# 6. Frontend Pages

## 6.1 Login Page

Components:

``` text
Logo
Email
Password
Remember Me
Login Button
```

------------------------------------------------------------------------

## 6.2 Dashboard

Display:

``` text
Total Products
Processed
Approved
Needs Review
Failed
Average Confidence
Classification Accuracy
Attribute Accuracy
LOV Compliance
UOM Compliance
```

Charts:

``` text
Products by Category
Processing Status
Confidence Distribution
Validation Failures
Review Queue
```

------------------------------------------------------------------------

# 7. Upload Page

UI:

``` text
┌───────────────────────────────────────┐
│ Upload Product Dataset                │
│                                       │
│     ┌───────────────────────────┐     │
│     │ Drag & Drop CSV / XLSX    │     │
│     │                           │     │
│     │       Browse Files        │     │
│     └───────────────────────────┘     │
│                                       │
│ File: products.xlsx                   │
│ Records: 1000                         │
│                                       │
│ [Validate]                            │
│ [Start Processing]                   │
└───────────────────────────────────────┘
```

Frontend validations:

-   File extension
-   File size
-   Empty file
-   Required columns
-   Duplicate rows

------------------------------------------------------------------------

# 8. Processing Monitor

``` text
Job: #JOB-1024

Status:
PROCESSING

Progress:
██████████████████░░░░ 82%

Processed:
820 / 1000

Approved:
700

Review Required:
105

Failed:
15

Current Stage:
Attribute Extraction
```

The frontend periodically requests:

``` http
GET /api/v1/jobs/{job_id}
```

For a production implementation, WebSocket or Server-Sent Events can be
added for live updates.

------------------------------------------------------------------------

# 9. Product List Page

Features:

``` text
Search
Filter by Category
Filter by Status
Filter by Confidence
Filter by Brand
Filter by Manufacturer
Sort by Confidence
Pagination
Bulk Review
```

Example:

``` text
┌──────────────────────────────────────────────────────┐
│ Search products...                                   │
├──────────┬──────────────┬───────────┬───────────────┤
│ MPN      │ Brand        │ Category  │ Status        │
├──────────┼──────────────┼───────────┼───────────────┤
│ PDS...   │ FRIGIDAIRE   │ Dishwasher│ Approved      │
│ XYZ...   │ UNKNOWN      │ Fittings  │ Review        │
│ ABC...   │ BRAND-X      │ Faucet    │ Approved      │
└──────────┴──────────────┴───────────┴───────────────┘
```

------------------------------------------------------------------------

# 10. Product Detail Page

Two-column design:

``` text
┌───────────────────────┬─────────────────────────────┐
│ RAW PRODUCT           │ AI ENRICHED PRODUCT        │
├───────────────────────┼─────────────────────────────┤
│ MPN                   │ MPN                         │
│ Raw Description       │ Brand                       │
│ Raw Manufacturer      │ Manufacturer                │
│ Raw Brand             │ Department                  │
│                       │ Class                       │
│                       │ Fine                        │
│                       │ Classpath                   │
├───────────────────────┴─────────────────────────────┤
│ ATTRIBUTES                                          │
├─────────────────────────────────────────────────────┤
│ Label      Value        UOM       Confidence         │
│ Voltage    120          V         98%                │
│ Sound      47           dBA       96%                │
├─────────────────────────────────────────────────────┤
│ EVIDENCE                                            │
│ Manufacturer source                                 │
│ Specification document                              │
├─────────────────────────────────────────────────────┤
│ [Accept] [Edit] [Reject]                            │
└─────────────────────────────────────────────────────┘
```

------------------------------------------------------------------------

# 11. Review Queue

Only uncertain records should require manual review.

``` text
Review Queue

┌──────────┬─────────────┬────────────┬─────────────┐
│ Product  │ Field       │ Confidence │ Reason      │
├──────────┼─────────────┼────────────┼─────────────┤
│ PDS001   │ Brand       │ 72%        │ Conflict    │
│ PDS002   │ Voltage     │ 68%        │ No source   │
│ PDS003   │ Category    │ 74%        │ Ambiguous   │
└──────────┴─────────────┴────────────┴─────────────┘
```

Reviewer actions:

``` text
Accept AI Value
Edit Value
Reject Value
Add Evidence
Mark Unknown
```

------------------------------------------------------------------------

# 12. Frontend Component Structure

``` text
src/
│
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   └── Table.tsx
│   │
│   ├── dashboard/
│   │   ├── StatCard.tsx
│   │   ├── CategoryChart.tsx
│   │   ├── QualityChart.tsx
│   │   └── ProcessingProgress.tsx
│   │
│   ├── products/
│   │   ├── ProductTable.tsx
│   │   ├── ProductDetail.tsx
│   │   ├── AttributeTable.tsx
│   │   └── EvidencePanel.tsx
│   │
│   ├── review/
│   │   ├── ReviewQueue.tsx
│   │   ├── ReviewCard.tsx
│   │   └── ReviewActions.tsx
│   │
│   └── upload/
│       ├── Dropzone.tsx
│       └── UploadProgress.tsx
│
├── pages/
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Upload.tsx
│   ├── Jobs.tsx
│   ├── Products.tsx
│   ├── ProductDetail.tsx
│   ├── Review.tsx
│   └── Metrics.tsx
│
├── services/
│   ├── api.ts
│   ├── productApi.ts
│   ├── jobApi.ts
│   ├── reviewApi.ts
│   └── metricsApi.ts
│
├── store/
│   ├── authStore.ts
│   ├── jobStore.ts
│   └── productStore.ts
│
├── types/
│   ├── product.ts
│   ├── attribute.ts
│   ├── job.ts
│   └── api.ts
│
└── App.tsx
```

------------------------------------------------------------------------

# 13. Backend Architecture

``` mermaid
flowchart TB

    CLIENT[React Client]

    CLIENT --> ROUTER[FastAPI Routers]

    ROUTER --> AUTH[Auth Service]
    ROUTER --> JOB[Job Service]
    ROUTER --> PRODUCT[Product Service]
    ROUTER --> REVIEW[Review Service]
    ROUTER --> EXPORT[Export Service]
    ROUTER --> METRICS[Metrics Service]

    JOB --> PIPELINE[AI Pipeline]
    PRODUCT --> DB[(PostgreSQL)]
    REVIEW --> DB
    JOB --> DB
    METRICS --> DB

    PIPELINE --> CLEAN[Cleaning]
    CLEAN --> ID[Identity Agent]
    ID --> CLASS[Classification Agent]
    CLASS --> RESEARCH[Research Agent]
    RESEARCH --> ATTR[Attribute Agent]
    ATTR --> NORMALIZE[Normalization]
    NORMALIZE --> CONTENT[Content Agent]
    CONTENT --> VALIDATE[Validation]
    VALIDATE --> CONF[Confidence]

    RESEARCH --> RAG[RAG Service]
    RAG --> VECTOR[(ChromaDB)]

    PIPELINE --> QUEUE[Redis / Celery]
```

------------------------------------------------------------------------

# 14. Backend Request Flow

Example: user uploads CSV.

``` text
React
  ↓
POST /api/v1/upload
  ↓
FastAPI
  ↓
Validate File
  ↓
Save File
  ↓
Create Job
  ↓
Return Job ID
  ↓
Frontend Redirects to Job Monitor
```

Response:

``` json
{
  "job_id": "JOB-1024",
  "filename": "products.xlsx",
  "records": 1000,
  "status": "queued"
}
```

------------------------------------------------------------------------

# 15. Backend Processing Flow

``` mermaid
sequenceDiagram

    participant U as User
    participant F as React
    participant A as FastAPI
    participant Q as Queue
    participant P as Pipeline
    participant R as RAG
    participant L as LLM
    participant D as Database

    U->>F: Upload Dataset
    F->>A: POST /upload
    A->>D: Create Job
    A->>Q: Queue Processing Job
    A-->>F: Return Job ID

    Q->>P: Start Job

    P->>P: Clean Data
    P->>P: Resolve Identity
    P->>P: Classify Product

    P->>R: Retrieve Context
    R-->>P: Rules + Evidence

    P->>L: Structured Extraction
    L-->>P: Attributes

    P->>P: Normalize UOM / LOV
    P->>L: Generate Descriptions
    L-->>P: Content

    P->>P: Validate
    P->>P: Calculate Confidence
    P->>D: Save Result

    F->>A: GET /jobs/{id}
    A->>D: Read Status
    D-->>A: Job Status
    A-->>F: Progress
```

------------------------------------------------------------------------

# 16. Backend Folder Structure

``` text
backend/
│
├── app/
│   ├── main.py
│   │
│   ├── config/
│   │   ├── settings.py
│   │   └── logging.py
│   │
│   ├── api/
│   │   ├── deps.py
│   │   └── routes/
│   │       ├── auth.py
│   │       ├── upload.py
│   │       ├── jobs.py
│   │       ├── products.py
│   │       ├── review.py
│   │       ├── metrics.py
│   │       └── export.py
│   │
│   ├── schemas/
│   │   ├── product.py
│   │   ├── attribute.py
│   │   ├── job.py
│   │   ├── review.py
│   │   └── response.py
│   │
│   ├── models/
│   │   ├── user.py
│   │   ├── product.py
│   │   ├── attribute.py
│   │   ├── job.py
│   │   ├── source.py
│   │   ├── review.py
│   │   └── validation.py
│   │
│   ├── services/
│   │   ├── upload_service.py
│   │   ├── product_service.py
│   │   ├── job_service.py
│   │   ├── review_service.py
│   │   ├── export_service.py
│   │   └── metrics_service.py
│   │
│   ├── agents/
│   │   ├── orchestrator.py
│   │   ├── identity_agent.py
│   │   ├── classification_agent.py
│   │   ├── research_agent.py
│   │   ├── attribute_agent.py
│   │   ├── normalization_agent.py
│   │   ├── content_agent.py
│   │   ├── validation_agent.py
│   │   └── confidence_agent.py
│   │
│   ├── rag/
│   │   ├── ingest.py
│   │   ├── embeddings.py
│   │   ├── retriever.py
│   │   └── vector_store.py
│   │
│   ├── pipeline/
│   │   ├── ingestion.py
│   │   ├── cleaning.py
│   │   ├── enrichment.py
│   │   └── exporter.py
│   │
│   ├── validators/
│   │   ├── schema_validator.py
│   │   ├── lov_validator.py
│   │   ├── uom_validator.py
│   │   └── content_validator.py
│   │
│   └── database/
│       ├── session.py
│       └── base.py
│
├── tests/
├── requirements.txt
├── Dockerfile
└── .env.example
```

------------------------------------------------------------------------

# 17. FastAPI API Architecture

Base URL:

``` text
/api/v1
```

## Authentication

``` http
POST /auth/login
POST /auth/register
GET  /auth/me
```

------------------------------------------------------------------------

## Upload

``` http
POST /upload
```

Request:

``` text
multipart/form-data
file = products.csv
```

Response:

``` json
{
  "job_id": "JOB-1024",
  "status": "queued",
  "total_records": 1000
}
```

------------------------------------------------------------------------

## Jobs

``` http
GET  /jobs
GET  /jobs/{job_id}
POST /jobs/{job_id}/process
POST /jobs/{job_id}/cancel
```

------------------------------------------------------------------------

## Products

``` http
GET   /jobs/{job_id}/products
GET   /products/{product_id}
PATCH /products/{product_id}
```

------------------------------------------------------------------------

## Review

``` http
GET  /review/queue
POST /products/{product_id}/approve
POST /products/{product_id}/reject
POST /products/{product_id}/review
```

------------------------------------------------------------------------

## Export

``` http
GET /jobs/{job_id}/export
GET /jobs/{job_id}/validation-report
```

------------------------------------------------------------------------

## Metrics

``` http
GET /jobs/{job_id}/metrics
GET /jobs/{job_id}/quality
```

------------------------------------------------------------------------

# 18. API Response Pattern

Use a consistent structure:

``` json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": {},
  "error": null
}
```

Error:

``` json
{
  "success": false,
  "message": "Invalid product ID",
  "data": null,
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "details": "No product exists with the supplied ID"
  }
}
```

------------------------------------------------------------------------

# 19. Backend Pipeline Modules

## Module 1 --- Ingestion

Responsibilities:

``` text
CSV
XLSX
JSON
  ↓
Read
  ↓
Schema Detect
  ↓
Normalize Headers
  ↓
Canonical Model
```

------------------------------------------------------------------------

## Module 2 --- Cleaning

Tasks:

``` text
Trim whitespace
Normalize case
Remove placeholders
Normalize special characters
Detect duplicates
Handle nulls
Normalize MPN
```

------------------------------------------------------------------------

## Module 3 --- Identity Resolution

``` text
MPN
 ↓
Manufacturer Master
 ↓
Brand Master
 ↓
Fuzzy Matching
 ↓
Evidence
 ↓
Resolved Identity
```

------------------------------------------------------------------------

## Module 4 --- Classification

``` text
Product Description
 ↓
Keyword Extraction
 ↓
Taxonomy Candidates
 ↓
LLM Classification
 ↓
Taxonomy Validation
 ↓
Final Classification
```

------------------------------------------------------------------------

## Module 5 --- Research

``` text
Product Identity
 ↓
Search / Source Retrieval
 ↓
Manufacturer Page
 ↓
Technical Document
 ↓
Evidence Extraction
 ↓
RAG Context
```

------------------------------------------------------------------------

## Module 6 --- Attribute Extraction

``` text
Category Schema
+
Product Evidence
 ↓
LLM Structured Extraction
 ↓
Attribute Candidates
```

------------------------------------------------------------------------

## Module 7 --- Normalization

``` text
Candidate Attribute
 ↓
LOV Lookup
 ↓
UOM Lookup
 ↓
Value Conversion
 ↓
Canonical Attribute
```

------------------------------------------------------------------------

## Module 8 --- Content Generation

Generate:

``` text
Invoice Description
Mobile Description
Short Description
Long Description
Retail Description
Marketing Description
```

------------------------------------------------------------------------

## Module 9 --- Validation

Check:

``` text
Required fields
LOV
UOM
Data types
Character limits
Cross-field consistency
Evidence
Duplicate values
```

------------------------------------------------------------------------

## Module 10 --- Confidence

Calculate:

``` text
Source Quality
+
Master Match
+
Extraction Confidence
+
Validation
+
Cross-source Agreement
=
Field Confidence
```

------------------------------------------------------------------------

# 20. Backend AI Agent Flow

``` mermaid
flowchart TB

    INPUT[Canonical Product]

    INPUT --> ORCH[Agent Orchestrator]

    ORCH --> ID[Identity Agent]
    ID --> CLASS[Classification Agent]

    CLASS --> RESEARCH[Research Agent]

    RESEARCH --> RAG[RAG Retrieval]

    RAG --> ATTR[Attribute Agent]

    ATTR --> NORMALIZE[Normalization Agent]

    NORMALIZE --> CONTENT[Content Agent]

    CONTENT --> VALIDATE[Validation Agent]

    VALIDATE --> CONF[Confidence Agent]

    CONF --> OUTPUT[Final Product]
```

------------------------------------------------------------------------

# 21. Agent Responsibilities

  Agent                  Main Responsibility
  ---------------------- -----------------------------
  Product Analyzer       Understand raw product
  Identity Agent         Manufacturer + brand
  Classification Agent   Department/class/fine
  Research Agent         Evidence collection
  Attribute Agent        Structured attributes
  Normalization Agent    LOV/UOM
  Content Agent          Descriptions/features
  Validation Agent       Rule validation
  Confidence Agent       Confidence + review routing

------------------------------------------------------------------------

# 22. Agent Input/Output Contract

Every agent should have structured input and output.

Example:

``` python
class AttributeResult(BaseModel):
    label: str
    value: str | None
    uom: str | None
    confidence: float
    source_id: str | None
    validated: bool
```

Do not rely on free-form LLM responses.

------------------------------------------------------------------------

# 23. LLM Integration Flow

``` mermaid
flowchart LR

    PRODUCT[Product]

    PRODUCT --> PROMPT[Prompt Builder]

    RULES[Category Rules] --> PROMPT
    EVIDENCE[Retrieved Evidence] --> PROMPT
    SCHEMA[Output Schema] --> PROMPT

    PROMPT --> LLM[LLM]

    LLM --> JSON[Structured JSON]

    JSON --> PYDANTIC[Pydantic Validation]

    PYDANTIC --> RESULT[Validated Result]
```

------------------------------------------------------------------------

# 24. RAG Backend Flow

``` text
Reference Documents
      ↓
Document Loader
      ↓
Text Extraction
      ↓
Chunking
      ↓
Embeddings
      ↓
ChromaDB

User/Product Query
      ↓
Embedding
      ↓
Similarity Search
      ↓
Top-K Context
      ↓
LLM
```

------------------------------------------------------------------------

# 25. Reference Data Structure

Recommended:

``` text
data/reference/
│
├── manufacturers.csv
├── brands.csv
├── taxonomy.csv
├── lov.csv
├── uom.csv
├── category_attributes.csv
├── content_guidelines.md
└── category_rules/
    ├── dishwasher.md
    ├── faucet.md
    ├── fitting.md
    └── appliance.md
```

------------------------------------------------------------------------

# 26. Database Tables

Recommended tables:

``` text
users
jobs
products
attributes
sources
validations
reviews
audit_logs
reference_versions
```

Relationship:

``` text
User
 ↓
Job
 ↓
Products
 ├── Attributes
 ├── Sources
 ├── Validations
 ├── Reviews
 └── Audit Logs
```

------------------------------------------------------------------------

# 27. Product Table

Suggested columns:

``` text
id
job_id
mpn
raw_description
manufacturer
brand
department
class
fine
classpath
status
confidence
created_at
updated_at
```

------------------------------------------------------------------------

# 28. Attribute Table

``` text
id
product_id
attribute_group
label
value
uom
source_id
confidence
validated
created_at
updated_at
```

------------------------------------------------------------------------

# 29. Review Table

``` text
id
product_id
field_name
ai_value
final_value
confidence
reason
reviewer_id
status
created_at
updated_at
```

------------------------------------------------------------------------

# 30. Evidence Table

``` text
id
product_id
source_type
url
title
content_snippet
source_hash
retrieved_at
```

------------------------------------------------------------------------

# 31. End-to-End Frontend + Backend Flow

``` mermaid
sequenceDiagram

    participant User
    participant UI as React
    participant API as FastAPI
    participant DB as PostgreSQL
    participant Queue as Redis/Celery
    participant Agent as Agent Pipeline
    participant RAG as ChromaDB
    participant LLM as Gemini/LLM

    User->>UI: Upload CSV
    UI->>API: POST /upload

    API->>DB: Create Job
    API->>Queue: Queue Job
    API-->>UI: Job ID

    Queue->>Agent: Start Processing

    Agent->>Agent: Clean Product
    Agent->>Agent: Resolve Identity
    Agent->>Agent: Classify

    Agent->>RAG: Retrieve Rules
    RAG-->>Agent: Context

    Agent->>LLM: Extract Attributes
    LLM-->>Agent: Structured JSON

    Agent->>Agent: Normalize LOV/UOM

    Agent->>LLM: Generate Descriptions
    LLM-->>Agent: Descriptions

    Agent->>Agent: Validate
    Agent->>Agent: Score Confidence

    Agent->>DB: Save Product

    UI->>API: GET /jobs/{id}
    API->>DB: Read Status
    DB-->>API: Status
    API-->>UI: Progress

    User->>UI: Open Review Queue
    UI->>API: GET /review/queue
    API->>DB: Get Low Confidence
    DB-->>API: Review Items
    API-->>UI: Review Items

    User->>UI: Approve / Edit
    UI->>API: PATCH /products/{id}
    API->>DB: Save Final Value

    User->>UI: Export
    UI->>API: GET /jobs/{id}/export
    API-->>UI: 252-column file
```

------------------------------------------------------------------------

# 32. Complete Request Lifecycle

``` text
USER ACTION
    ↓
REACT COMPONENT
    ↓
ZUSTAND STATE
    ↓
AXIOS
    ↓
FASTAPI ROUTER
    ↓
Pydantic Validation
    ↓
SERVICE LAYER
    ↓
PIPELINE / DATABASE
    ↓
AI AGENTS
    ↓
RAG / LLM
    ↓
VALIDATION
    ↓
DATABASE
    ↓
FASTAPI RESPONSE
    ↓
AXIOS
    ↓
ZUSTAND
    ↓
REACT UI
```

------------------------------------------------------------------------

# 33. Frontend State Management

Use Zustand for:

``` text
auth
currentJob
processingProgress
selectedProduct
filters
reviewQueue
dashboardMetrics
```

Example conceptual store:

``` text
authStore
 ├── user
 ├── token
 ├── login()
 └── logout()

jobStore
 ├── currentJob
 ├── progress
 ├── status
 └── fetchJob()

productStore
 ├── products
 ├── filters
 ├── selectedProduct
 └── fetchProducts()
```

------------------------------------------------------------------------

# 34. Frontend API Service

Keep API calls separate from components.

``` text
components
    ↓
hooks
    ↓
services
    ↓
axios
    ↓
FastAPI
```

Do not put raw Axios calls everywhere in React components.

------------------------------------------------------------------------

# 35. Authentication Flow

``` mermaid
sequenceDiagram

    participant U as User
    participant UI as React
    participant API as FastAPI
    participant DB as Database

    U->>UI: Enter Credentials
    UI->>API: POST /auth/login
    API->>DB: Verify User
    DB-->>API: User Valid
    API-->>UI: JWT Token
    UI->>UI: Store Auth State

    UI->>API: Authorized Request
    API->>API: Verify JWT
    API-->>UI: Response
```

Never store API keys such as LLM provider keys in React/frontend code.

------------------------------------------------------------------------

# 36. Environment Variables

Backend `.env`:

``` env
APP_ENV=development

DATABASE_URL=postgresql://user:password@localhost:5432/unihack

JWT_SECRET=change_me

LLM_API_KEY=your_key_here

EMBEDDING_API_KEY=your_key_here

REDIS_URL=redis://localhost:6379

CHROMA_HOST=localhost
CHROMA_PORT=8000
```

Frontend `.env`:

``` env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Only public frontend configuration should be exposed through `VITE_*`.

------------------------------------------------------------------------

# 37. Local Development Architecture

``` mermaid
flowchart TB

    BROWSER[Browser]

    BROWSER --> FRONTEND[Vite Dev Server :5173]

    FRONTEND --> BACKEND[FastAPI :8000]

    BACKEND --> DB[(PostgreSQL :5432)]
    BACKEND --> REDIS[(Redis :6379)]
    BACKEND --> CHROMA[(ChromaDB)]

    BACKEND --> LLM[External LLM API]
```

------------------------------------------------------------------------

# 38. Docker Architecture

Recommended services:

``` yaml
services:

  frontend:
    build: ./frontend
    ports:
      - "5173:5173"

  backend:
    build: ./backend
    ports:
      - "8000:8000"

  postgres:
    image: postgres

  redis:
    image: redis

  chroma:
    image: chromadb/chroma

  worker:
    build: ./backend
```

------------------------------------------------------------------------

# 39. Production Deployment Flow

``` mermaid
flowchart TB

    USER[User Browser]

    USER --> FRONTEND[Frontend Hosting]

    FRONTEND --> API[FastAPI Cloud Service]

    API --> DB[(Managed PostgreSQL)]

    API --> REDIS[(Managed Redis)]

    REDIS --> WORKER[AI Worker]

    WORKER --> VECTOR[(Vector DB)]

    WORKER --> LLM[LLM API]

    WORKER --> STORAGE[Object Storage]

    STORAGE --> EXPORT[Delivery Files]
```

------------------------------------------------------------------------

# 40. Recommended Hackathon Development Stack

If the team has limited time, use:

``` text
Frontend
React
TypeScript
Vite
Tailwind CSS
shadcn/ui
Recharts
Axios

Backend
Python
FastAPI
Pydantic
SQLAlchemy

AI
LangGraph
LangChain
Gemini
Structured Outputs

RAG
ChromaDB
Embeddings

Data
Pandas
OpenPyXL

Database
SQLite initially
PostgreSQL if deployment requires it

Async
FastAPI BackgroundTasks for MVP
Celery + Redis for scalable version

Deployment
Docker
Render / Railway
```

------------------------------------------------------------------------

# 41. What NOT to Use Initially

Avoid overengineering the hackathon MVP.

Do not start with:

``` text
Kubernetes
Microservices
Kafka
Multiple databases
Complex event-driven architecture
Huge cloud infrastructure
```

Start with:

``` text
React
    +
FastAPI
    +
Python Pipeline
    +
LangGraph
    +
RAG
    +
SQLite/PostgreSQL
```

Then add Redis/Celery if batch processing requires it.

------------------------------------------------------------------------

# 42. MVP vs Production

  Feature      MVP               Production
  ------------ ----------------- ---------------------------------
  Frontend     React             React
  Backend      FastAPI           FastAPI
  Database     SQLite            PostgreSQL
  Queue        BackgroundTasks   Celery + Redis
  Vector DB    ChromaDB          Chroma/Qdrant/managed vector DB
  Auth         Simple JWT        JWT + RBAC/OAuth
  Processing   Single worker     Multiple workers
  Storage      Local             Object Storage
  Monitoring   Logs              Structured observability
  Deployment   Render/Railway    Cloud infrastructure
  Scaling      Limited           Horizontal workers

------------------------------------------------------------------------

# 43. Development Milestones

## Phase 1 --- Foundation

``` text
Create repository
Setup React
Setup FastAPI
Setup database
Setup environment variables
Create basic API
```

------------------------------------------------------------------------

## Phase 2 --- Data Pipeline

``` text
Upload CSV
Read Excel
Clean data
Canonical model
Database storage
```

------------------------------------------------------------------------

## Phase 3 --- AI

``` text
Identity Agent
Classification Agent
RAG
Attribute Agent
Normalization
Description Agent
```

------------------------------------------------------------------------

## Phase 4 --- Quality

``` text
Validation
Confidence
Evidence
Review queue
```

------------------------------------------------------------------------

## Phase 5 --- UI

``` text
Dashboard
Upload
Processing
Products
Review
Metrics
Export
```

------------------------------------------------------------------------

## Phase 6 --- Evaluation

``` text
Ground truth
Precision
Recall
F1
Attribute accuracy
Classification accuracy
LOV compliance
UOM compliance
```

------------------------------------------------------------------------

# 44. Recommended Git Branch Strategy

``` text
main
 │
 ├── develop
 │
 ├── feature/frontend-dashboard
 ├── feature/frontend-review
 ├── feature/backend-api
 ├── feature/data-pipeline
 ├── feature/agent-classification
 ├── feature/agent-attributes
 ├── feature/rag
 └── feature/validation
```

For a small team:

``` text
main
develop
feature/*
```

is enough.

------------------------------------------------------------------------

# 45. Team Division

## Member 1 --- Frontend

``` text
React
Dashboard
Upload
Product Detail
Review UI
Charts
```

## Member 2 --- Backend

``` text
FastAPI
Database
Authentication
APIs
Export
```

## Member 3 --- AI/Data

``` text
Pandas
Cleaning
Agents
LangGraph
RAG
LLM
```

## Member 4 --- Validation/Research

``` text
LOV
UOM
Taxonomy
Validation
Evaluation
Evidence
```

------------------------------------------------------------------------

# 46. API-to-UI Mapping

  UI Screen        API
  ---------------- --------------------------
  Login            `/auth/login`
  Dashboard        `/jobs/{id}/metrics`
  Upload           `/upload`
  Job Monitor      `/jobs/{id}`
  Product List     `/jobs/{id}/products`
  Product Detail   `/products/{id}`
  Review Queue     `/review/queue`
  Approve          `/products/{id}/approve`
  Edit             `/products/{id}` PATCH
  Export           `/jobs/{id}/export`
  Evaluation       `/jobs/{id}/quality`

------------------------------------------------------------------------

# 47. Performance Strategy

Important optimizations:

``` text
1. Cache repeated MPN lookups
2. Cache embeddings
3. Cache RAG results
4. Use deterministic rules before LLM
5. Batch LLM requests where safe
6. Process records asynchronously
7. Store intermediate results
8. Retry failed individual products
9. Avoid reprocessing approved products
10. Use structured output
```

------------------------------------------------------------------------

# 48. Cost Optimization

LLM should only be used where it adds value.

``` text
Exact Master Match
      ↓
No LLM

Fuzzy Match
      ↓
Maybe LLM

Clear Category
      ↓
No expensive reasoning

Ambiguous Category
      ↓
LLM

Known Attribute
      ↓
Rule / Parser

Unknown Attribute
      ↓
RAG + LLM
```

This reduces both API cost and processing time.

------------------------------------------------------------------------

# 49. Final Recommended Architecture

``` text
                         USER
                          │
                          ▼
              ┌──────────────────────┐
              │ React + TypeScript   │
              │ Tailwind + shadcn    │
              └──────────┬───────────┘
                         │ Axios
                         ▼
              ┌──────────────────────┐
              │      FastAPI        │
              │ REST + Auth + Jobs  │
              └──────────┬───────────┘
                         │
              ┌──────────┴───────────┐
              ▼                      ▼
       ┌─────────────┐       ┌──────────────┐
       │ PostgreSQL  │       │ Redis/Queue  │
       └─────────────┘       └───────┬──────┘
                                      │
                                      ▼
                         ┌─────────────────────┐
                         │ LangGraph Pipeline  │
                         └──────────┬──────────┘
                                    │
             ┌──────────────────────┼─────────────────────┐
             ▼                      ▼                     ▼
       Identity Agent       Classification Agent    Research Agent
             │                      │                     │
             └──────────────────────┼─────────────────────┘
                                    ▼
                              ┌────────────┐
                              │ RAG Layer  │
                              │ ChromaDB   │
                              └─────┬──────┘
                                    │
                                    ▼
                              ┌────────────┐
                              │ LLM/Gemini │
                              └─────┬──────┘
                                    │
                                    ▼
                         Attribute + Content
                                    │
                                    ▼
                         ┌──────────────────┐
                         │ Normalization    │
                         │ LOV + UOM        │
                         └────────┬─────────┘
                                  │
                                  ▼
                         ┌──────────────────┐
                         │ Validation       │
                         └────────┬─────────┘
                                  │
                                  ▼
                         ┌──────────────────┐
                         │ Confidence       │
                         └────────┬─────────┘
                                  │
                         ┌────────┴────────┐
                         ▼                 ▼
                    Auto Approve       Human Review
                         │                 │
                         └────────┬────────┘
                                  ▼
                         ┌──────────────────┐
                         │ Canonical Model  │
                         └────────┬─────────┘
                                  ▼
                         ┌──────────────────┐
                         │ 252-Column CSV  │
                         └──────────────────┘
```

------------------------------------------------------------------------

# 50. Final Rule for Implementation

The project should follow this separation:

``` text
FRONTEND
Only UI + State + API Calls

        ↓

BACKEND
API + Authentication + Jobs + Database

        ↓

PIPELINE
Cleaning + Transformation

        ↓

AGENTS
Reasoning / AI

        ↓

RAG
Knowledge Retrieval

        ↓

VALIDATION
Deterministic Quality Control

        ↓

DATABASE
Persist Everything

        ↓

EXPORT
252-Column Delivery
```

The frontend should NEVER directly call the LLM provider.

The backend should NEVER depend on frontend-specific logic.

The AI agents should NEVER directly write the final CSV.

The final CSV should only be generated after validation and review.
