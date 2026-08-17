# UniHack --- Remaining Project Documentation

## Testing, Security, Evaluation, Prompting, API Contracts, Database, Deployment & Hackathon Readiness

> This document covers the important parts that are commonly missed
> after PRD, architecture, frontend/backend flow and technology-stack
> documentation.

------------------------------------------------------------------------

# 1. Documentation Map

The complete project documentation should now be thought of as:

``` text
01_PRD.md
    ↓
02_ARCHITECTURE_AND_DIAGRAMS.md
    ↓
03_FRONTEND_BACKEND_FLOW_TECH_STACK.md
    ↓
04_REMAINING_PROJECT_DOCUMENTATION.md   ← THIS FILE
```

This file covers:

``` text
Testing
Security
Evaluation
AI Prompt Design
Data Contracts
Database Details
Error Handling
Observability
Deployment
CI/CD
Performance
Cost Control
Data Governance
Accessibility
UX Rules
Demo Plan
Hackathon Pitch
Judge Questions
Risk Register
Implementation Checklist
```

------------------------------------------------------------------------

# 2. Functional Requirements

## FR-01 --- Authentication

The system must support:

-   Login
-   Logout
-   Session/token management
-   Role-based access
-   Protected APIs

Roles:

``` text
Admin
Reviewer
Operator
Viewer
```

------------------------------------------------------------------------

## FR-02 --- Dataset Upload

Users should be able to upload:

``` text
CSV
XLSX
```

System must validate:

-   Extension
-   File size
-   Required headers
-   Empty records
-   Duplicate records
-   Encoding
-   Column compatibility

------------------------------------------------------------------------

## FR-03 --- Batch Processing

The system must create a processing job.

Example:

``` text
JOB-1001
Total Records: 5000
Status: QUEUED
```

Possible states:

``` text
QUEUED
VALIDATING
PROCESSING
REVIEW_REQUIRED
COMPLETED
FAILED
CANCELLED
```

------------------------------------------------------------------------

## FR-04 --- Product Enrichment

The system should enrich product records with:

``` text
Identity
Brand
Manufacturer
Classification
Attributes
LOV
UOM
Descriptions
Features
Evidence
Confidence
```

------------------------------------------------------------------------

## FR-05 --- Human Review

Low-confidence fields should be routed to a review queue.

Reviewer can:

``` text
Accept
Edit
Reject
Mark Unknown
```

Every change should be recorded in an audit log.

------------------------------------------------------------------------

## FR-06 --- Export

The system should generate the required final delivery structure.

``` text
Validated Product Data
        ↓
Delivery Mapping
        ↓
252-Column Output
        ↓
CSV/XLSX
```

------------------------------------------------------------------------

# 3. Non-Functional Requirements

## Performance

Target MVP:

``` text
UI interaction: < 1 second where possible
API read request: < 500 ms where possible
Upload acknowledgement: < 2 seconds
Job status refresh: 1–3 seconds
```

AI processing time will depend on:

-   Number of products
-   Number of attributes
-   LLM provider
-   Retrieval volume
-   Rate limits

------------------------------------------------------------------------

## Reliability

Target:

``` text
Failed individual product
        ↓
Retry only that product
```

The entire batch should not fail because of one bad record.

------------------------------------------------------------------------

## Scalability

Architecture should support:

``` text
100 products
      ↓
1,000 products
      ↓
10,000+ products
```

without redesigning the complete application.

------------------------------------------------------------------------

# 4. Data Contract

The internal canonical product model should be the central contract.

Example:

``` json
{
  "product_id": "P-10001",
  "mpn": "ABC-123",
  "manufacturer": {
    "name": "Example Manufacturer",
    "confidence": 0.97
  },
  "brand": {
    "name": "Example Brand",
    "confidence": 0.95
  },
  "classification": {
    "department": "Plumbing",
    "class": "Faucets",
    "fine": "Kitchen Faucets",
    "confidence": 0.91
  },
  "attributes": [
    {
      "label": "Finish",
      "value": "Chrome",
      "uom": null,
      "confidence": 0.98
    }
  ],
  "descriptions": {
    "short": "...",
    "long": "..."
  },
  "evidence": [],
  "validation": {
    "status": "passed",
    "errors": []
  },
  "overall_confidence": 0.94,
  "status": "approved"
}
```

------------------------------------------------------------------------

# 5. Attribute Data Contract

Every extracted attribute should contain:

``` text
label
value
uom
confidence
source
source_type
validation_status
extraction_method
```

Example:

``` json
{
  "label": "Voltage",
  "value": "120",
  "uom": "V",
  "confidence": 0.98,
  "source": "manufacturer_spec",
  "source_type": "manufacturer",
  "validation_status": "passed",
  "extraction_method": "llm"
}
```

------------------------------------------------------------------------

# 6. AI Output Contract

Never accept arbitrary free-form LLM text as the final data.

Use:

``` text
LLM
 ↓
JSON
 ↓
Pydantic
 ↓
Rule Validator
 ↓
Canonical Model
```

Invalid JSON:

``` text
LLM Output
   ↓
Parse Error
   ↓
Retry / Repair
   ↓
Validation
```

------------------------------------------------------------------------

# 7. Prompt Engineering Strategy

Use separate prompts for separate responsibilities.

Do NOT use one giant prompt for the complete system.

Recommended:

``` text
identity_prompt
classification_prompt
research_prompt
attribute_prompt
normalization_prompt
content_prompt
validation_prompt
confidence_prompt
```

------------------------------------------------------------------------

# 8. Identity Agent Prompt Structure

``` text
SYSTEM:
You are a product identity resolution agent.

TASK:
Determine the most likely manufacturer and brand.

INPUT:
MPN
Raw Description
Existing Manufacturer
Existing Brand

RULES:
1. Prefer exact master-data matches.
2. Do not invent a manufacturer.
3. If evidence is insufficient, return UNKNOWN.
4. Return confidence.
5. Return evidence references.

OUTPUT:
Strict JSON.
```

------------------------------------------------------------------------

# 9. Classification Prompt Structure

``` text
SYSTEM:
You are a product taxonomy classification agent.

INPUT:
Product description
Manufacturer
Brand
Retrieved taxonomy
Retrieved examples

TASK:
Assign:
Department
Class
Fine
Classpath

RULES:
Use only valid taxonomy values.
Do not create categories.
Return UNKNOWN if evidence is insufficient.

OUTPUT:
Strict JSON.
```

------------------------------------------------------------------------

# 10. Attribute Extraction Prompt

``` text
SYSTEM:
Extract only attributes supported by the supplied evidence.

INPUT:
Product
Category schema
Evidence

RULES:
- Do not hallucinate.
- Preserve numeric values.
- Identify UOM.
- Return null when unknown.
- Follow allowed attribute schema.
- Include confidence.

OUTPUT:
Structured JSON.
```

------------------------------------------------------------------------

# 11. Description Generation Prompt

``` text
SYSTEM:
Generate product content using only verified product information.

RULES:
- No invented specifications.
- No unsupported claims.
- No exaggerated marketing claims.
- Follow requested character limits.
- Keep terminology consistent.
```

------------------------------------------------------------------------

# 12. Prompt Versioning

Prompts should be stored as files:

``` text
prompts/
├── identity/
│   ├── v1.txt
│   └── v2.txt
├── classification/
│   └── v1.txt
├── attributes/
│   └── v1.txt
├── content/
│   └── v1.txt
└── validation/
    └── v1.txt
```

Store the prompt version with each AI result.

``` text
prompt_version = "attribute-v1"
model = "selected-llm-model"
```

This makes results reproducible.

------------------------------------------------------------------------

# 13. Confidence Scoring

Confidence should not blindly equal the LLM's self-reported confidence.

Recommended model:

``` text
Final Confidence =
    25% Evidence Quality
  + 20% Master Data Match
  + 20% Extraction Confidence
  + 20% Validation Score
  + 15% Cross-Source Agreement
```

Example:

``` text
Evidence = 0.95
Master Match = 1.00
Extraction = 0.90
Validation = 1.00
Agreement = 0.90

Final ≈ 0.95
```

------------------------------------------------------------------------

# 14. Review Routing

Example thresholds:

``` text
Confidence >= 0.90
        ↓
AUTO APPROVE

0.75 – 0.89
        ↓
OPTIONAL REVIEW

< 0.75
        ↓
MANDATORY REVIEW
```

These thresholds should be configurable.

------------------------------------------------------------------------

# 15. Validation Framework

Validation has two layers.

## Deterministic Validation

Examples:

``` text
Allowed LOV
Allowed UOM
Required fields
Data types
String length
Regex
Numeric range
Duplicate check
```

## Semantic Validation

Examples:

``` text
Does category match description?
Does attribute belong to category?
Does UOM make sense?
Does generated content contradict evidence?
```

------------------------------------------------------------------------

# 16. Validation Pipeline

``` mermaid
flowchart LR

    INPUT[AI Result]

    INPUT --> SCHEMA[Schema Validation]
    SCHEMA --> LOV[LOV Validation]
    LOV --> UOM[UOM Validation]
    UOM --> RANGE[Range Validation]
    RANGE --> CROSS[Cross-field Validation]
    CROSS --> EVIDENCE[Evidence Validation]
    EVIDENCE --> RESULT[Validation Result]
```

------------------------------------------------------------------------

# 17. Error Taxonomy

Use standardized error codes.

``` text
FILE_INVALID
FILE_TOO_LARGE
MISSING_COLUMN
INVALID_FORMAT
DUPLICATE_PRODUCT
IDENTITY_NOT_FOUND
CLASSIFICATION_FAILED
RESEARCH_FAILED
ATTRIBUTE_EXTRACTION_FAILED
LOV_INVALID
UOM_INVALID
VALIDATION_FAILED
LLM_TIMEOUT
LLM_RATE_LIMIT
RAG_FAILURE
DATABASE_ERROR
EXPORT_FAILED
```

------------------------------------------------------------------------

# 18. Retry Strategy

Retry transient failures only.

``` text
LLM timeout
    ↓
Retry 1
    ↓
Retry 2
    ↓
Retry 3
    ↓
Failed
```

Use exponential backoff:

``` text
1 sec
2 sec
4 sec
8 sec
```

Do not endlessly retry invalid inputs.

------------------------------------------------------------------------

# 19. Dead-Letter Strategy

If a record repeatedly fails:

``` text
Processing
    ↓
Retry
    ↓
Retry
    ↓
Retry
    ↓
Dead Letter / Failed Queue
    ↓
Human Investigation
```

Store:

``` text
product_id
error_code
error_message
attempt_count
last_attempt_at
```

------------------------------------------------------------------------

# 20. Audit Logging

Every important action should be recorded.

Examples:

``` text
USER_LOGIN
FILE_UPLOAD
JOB_CREATED
AI_PROCESSING_STARTED
ATTRIBUTE_UPDATED
REVIEW_APPROVED
REVIEW_REJECTED
PRODUCT_EDITED
EXPORT_CREATED
```

Audit entry:

``` json
{
  "user_id": "U-10",
  "action": "ATTRIBUTE_UPDATED",
  "product_id": "P-1001",
  "field": "Voltage",
  "old_value": "110",
  "new_value": "120",
  "timestamp": "..."
}
```

------------------------------------------------------------------------

# 21. Security Architecture

``` text
Browser
   ↓ HTTPS
API Gateway / FastAPI
   ↓ JWT
Authorization
   ↓
Service Layer
   ↓
Database
```

Security requirements:

``` text
HTTPS
JWT
RBAC
Input validation
File validation
Rate limiting
Secret management
SQL injection protection
CORS configuration
Audit logs
```

------------------------------------------------------------------------

# 22. File Upload Security

Never trust the filename or extension alone.

Check:

``` text
Extension
MIME type
File size
File structure
Maximum rows
Malicious content
```

Store uploaded files outside executable directories.

------------------------------------------------------------------------

# 23. Secret Management

Never commit:

``` text
API keys
JWT secrets
Database passwords
Cloud credentials
```

Bad:

``` python
API_KEY = "AIza...."
```

Good:

``` python
API_KEY = os.getenv("LLM_API_KEY")
```

Use `.env` locally and managed secrets in production.

------------------------------------------------------------------------

# 24. RBAC

Example permissions:

  Action              Admin   Operator   Reviewer   Viewer
  ----------------- ------- ---------- ---------- --------
  Upload                  ✓          ✓          ✗        ✗
  Process                 ✓          ✓          ✗        ✗
  Review                  ✓          ✓          ✓        ✗
  Edit Product            ✓          ✓          ✓        ✗
  Export                  ✓          ✓          ✓        ✓
  User Management         ✓          ✗          ✗        ✗

------------------------------------------------------------------------

# 25. Observability

Track:

``` text
API latency
Job duration
LLM latency
LLM errors
Token usage
RAG retrieval time
Database latency
Failed products
Review rate
Validation failures
```

Recommended logging:

``` text
INFO
WARNING
ERROR
```

Never log sensitive secrets.

------------------------------------------------------------------------

# 26. Metrics Dashboard

Business metrics:

``` text
Total Products
Processed Products
Approved Products
Review Required
Failed Products
```

AI metrics:

``` text
Classification Accuracy
Attribute Accuracy
Extraction Success
Average Confidence
Hallucination Rate
```

Compliance metrics:

``` text
LOV Compliance
UOM Compliance
Required Field Completion
```

Operational metrics:

``` text
Average Processing Time
Products/Minute
LLM Calls/Product
Cost/Product
```

------------------------------------------------------------------------

# 27. Evaluation Framework

Create a ground-truth dataset.

Example:

``` text
evaluation/
├── ground_truth.csv
├── predictions.csv
├── evaluate.py
└── report.json
```

Ground truth:

``` text
MPN
Manufacturer
Brand
Department
Class
Fine
Attribute
Value
UOM
```

------------------------------------------------------------------------

# 28. Classification Metrics

Use:

``` text
Accuracy
Precision
Recall
F1-score
```

For hierarchical taxonomy, additionally calculate:

``` text
Department Accuracy
Class Accuracy
Fine Accuracy
```

------------------------------------------------------------------------

# 29. Attribute Metrics

Measure:

``` text
Attribute Presence Accuracy
Value Accuracy
UOM Accuracy
LOV Compliance
```

Example:

``` text
Expected:
Voltage = 120 V

Predicted:
Voltage = 120 V

Correct = 1
```

------------------------------------------------------------------------

# 30. Content Quality Metrics

Evaluate:

``` text
Factuality
Completeness
Character Limit Compliance
Duplicate Content
Unsupported Claims
Readability
```

For hackathon demo, show:

``` text
Content Quality: 94%
```

only if supported by your actual evaluation.

Do not invent performance numbers.

------------------------------------------------------------------------

# 31. Human Review Metrics

Track:

``` text
Review Rate
Average Review Time
AI Acceptance Rate
AI Edit Rate
AI Rejection Rate
```

A useful metric:

``` text
Human Effort Reduction
=
1 - Review Required / Total Products
```

------------------------------------------------------------------------

# 32. Golden Dataset

Before the final demo, create 30--100 carefully verified products.

Include difficult cases:

``` text
Missing brand
Wrong MPN
Ambiguous description
Multiple UOMs
Unknown attribute
Conflicting evidence
Duplicate product
```

Use this dataset for regression testing.

------------------------------------------------------------------------

# 33. Regression Testing

Whenever you change:

``` text
Prompt
Model
Agent
Taxonomy
Normalization rule
Validation rule
```

run the golden dataset again.

Compare:

``` text
Old Score
New Score
Failures
Regressions
```

------------------------------------------------------------------------

# 34. Unit Tests

Backend:

``` text
test_cleaning.py
test_identity.py
test_classification.py
test_normalization.py
test_validation.py
test_confidence.py
test_export.py
```

Frontend:

``` text
Dashboard.test.tsx
Upload.test.tsx
ProductTable.test.tsx
ReviewQueue.test.tsx
```

------------------------------------------------------------------------

# 35. Integration Tests

Test complete flows:

``` text
Upload
 ↓
Create Job
 ↓
Process
 ↓
Store
 ↓
Review
 ↓
Export
```

------------------------------------------------------------------------

# 36. End-to-End Test

Example:

``` text
1. Login
2. Upload sample.xlsx
3. Start processing
4. Wait for completion
5. Open product
6. Review low-confidence field
7. Approve
8. Export
9. Verify output columns
```

------------------------------------------------------------------------

# 37. CI/CD Pipeline

``` mermaid
flowchart LR

    DEV[Developer]
    DEV --> GIT[Git Push]
    GIT --> CI[CI Pipeline]

    CI --> LINT[Lint]
    LINT --> TEST[Test]
    TEST --> BUILD[Build]
    BUILD --> SECURITY[Security Scan]

    SECURITY --> DEPLOY[Deploy]
```

Recommended GitHub Actions stages:

``` text
lint
test
build
docker-build
deploy
```

------------------------------------------------------------------------

# 38. Deployment Environments

Use:

``` text
Development
Staging
Production
```

Configuration should differ by environment.

``` text
.env.development
.env.staging
.env.production
```

Never use production credentials locally.

------------------------------------------------------------------------

# 39. Backup Strategy

Database:

``` text
Daily backup
Retention policy
Point-in-time recovery where available
```

Files:

``` text
Raw input
Processed output
Audit artifacts
```

Keep important artifacts separately from temporary processing files.

------------------------------------------------------------------------

# 40. Data Lifecycle

``` text
Upload
 ↓
Raw Storage
 ↓
Processing
 ↓
Canonical Data
 ↓
Review
 ↓
Final Export
 ↓
Archive
```

Define retention rules before production.

------------------------------------------------------------------------

# 41. Accessibility

Frontend should support:

``` text
Keyboard navigation
Readable contrast
Focus states
Accessible labels
Error messages
Responsive layout
Screen-reader friendly controls
```

Do not rely only on color to indicate:

``` text
Approved
Review
Failed
```

Use text/badges/icons as well.

------------------------------------------------------------------------

# 42. UX Principles

The interface should answer three questions immediately:

``` text
What is happening?
What needs my attention?
What can I do next?
```

Dashboard priority:

``` text
Processing Status
 ↓
Review Queue
 ↓
Quality
 ↓
Metrics
```

------------------------------------------------------------------------

# 43. Empty States

Example:

``` text
No products found.

Try:
• changing the search
• clearing filters
• uploading a dataset
```

------------------------------------------------------------------------

# 44. Error States

Bad:

``` text
Something went wrong.
```

Good:

``` text
Processing could not start because 3 required columns
are missing: MPN, Description, Manufacturer.

Fix the file and upload it again.
```

------------------------------------------------------------------------

# 45. Loading States

Use:

``` text
Skeleton
Spinner
Progress bar
Stage indicator
```

For long AI processing, always show:

``` text
Current stage
Progress
Processed count
Failed count
Estimated remaining work where reliable
```

------------------------------------------------------------------------

# 46. Explainable AI

For every important AI decision, expose:

``` text
Predicted Value
Confidence
Evidence
Reason
Agent
Model
Prompt Version
```

Example:

``` text
Classification: Kitchen Faucet

Confidence: 92%

Evidence:
Manufacturer specification
Product description

Agent:
Classification Agent v1

Status:
Validated
```

------------------------------------------------------------------------

# 47. AI Guardrails

The AI must follow:

``` text
Never invent manufacturer
Never invent MPN
Never invent specifications
Never create taxonomy values
Never create LOV values
Never create UOM values
Never claim unsupported certification
Never override validated master data without evidence
```

When uncertain:

``` text
UNKNOWN
```

is better than hallucination.

------------------------------------------------------------------------

# 48. Deterministic-First Architecture

Important principle:

``` text
Known Rule
   ↓
Use Rule

Known Master Data
   ↓
Use Master Data

Simple Parser
   ↓
Use Parser

Ambiguous Case
   ↓
Use LLM

Unknown
   ↓
Human Review
```

This makes the system:

``` text
Cheaper
Faster
More reliable
More explainable
```

------------------------------------------------------------------------

# 49. Caching

Cache:

``` text
MPN lookup
Manufacturer lookup
Brand lookup
Embeddings
RAG retrieval
Repeated LLM classification
```

Cache key example:

``` text
hash(
    normalized_product_text
    +
    category
    +
    prompt_version
)
```

Invalidate cache when:

``` text
Prompt changes
Taxonomy changes
Reference data changes
Model changes
```

------------------------------------------------------------------------

# 50. Cost Tracking

Track per job:

``` text
Input tokens
Output tokens
LLM calls
Embedding calls
Processing time
Estimated API cost
```

Example:

``` text
Job: JOB-1001

Products: 1000
LLM calls: 2400
Embedding calls: 1200
Estimated cost: $X
```

Do not display a made-up cost in the final demo; calculate it from
actual usage.

------------------------------------------------------------------------

# 51. Demo Dataset Strategy

Prepare three datasets:

## Dataset A --- Easy

``` text
Clear manufacturer
Clear MPN
Clear description
Known category
```

## Dataset B --- Medium

``` text
Partial information
Missing brand
Different wording
Multiple attributes
```

## Dataset C --- Difficult

``` text
Ambiguous category
Conflicting sources
Missing fields
Invalid values
Duplicate records
```

This demonstrates that the system is not just a happy-path demo.

------------------------------------------------------------------------

# 52. Hackathon Demo Flow

Recommended 5--7 minute demo:

``` text
00:00 — Problem
01:00 — Solution
02:00 — Upload Dataset
02:30 — AI Processing
03:30 — Show Enrichment
04:30 — Show Evidence + Confidence
05:00 — Human Review
05:30 — Validation
06:00 — Export
06:30 — Impact / Metrics
```

------------------------------------------------------------------------

# 53. Presentation Story

Start with:

``` text
Raw product data is messy.

The same product can have:
- inconsistent descriptions
- missing attributes
- wrong taxonomy
- inconsistent units
- incomplete metadata
```

Then:

``` text
Our system converts this unstructured product information
into validated, standardized, delivery-ready product data.
```

Then show:

``` text
Raw
 ↓
AI Enrichment
 ↓
Validation
 ↓
Human Review
 ↓
Final Delivery
```

------------------------------------------------------------------------

# 54. Key Differentiator

Do not pitch this as:

> "We made an AI chatbot."

Pitch it as:

> "We built an agentic product-data intelligence pipeline that combines
> deterministic validation, RAG-based evidence retrieval, specialized AI
> agents, confidence scoring and human-in-the-loop review to transform
> messy product data into standardized delivery-ready records."

------------------------------------------------------------------------

# 55. Why Agentic AI?

Instead of one LLM:

``` text
One Giant Prompt
       ↓
Unreliable Result
```

Use specialized agents:

``` text
Identity
   ↓
Classification
   ↓
Research
   ↓
Attributes
   ↓
Normalization
   ↓
Content
   ↓
Validation
   ↓
Confidence
```

Each agent has:

``` text
Specific responsibility
Specific input
Specific output
Specific validation
```

------------------------------------------------------------------------

# 56. Why RAG?

Without RAG:

``` text
LLM
 ↓
General Knowledge
 ↓
Potential Hallucination
```

With RAG:

``` text
Product
 ↓
Retrieve trusted context
 ↓
Rules + Taxonomy + Evidence
 ↓
LLM
 ↓
Grounded Output
```

------------------------------------------------------------------------

# 57. Why Human-in-the-Loop?

AI should not automatically make every decision.

Use:

``` text
High Confidence
      ↓
Automatic

Low Confidence
      ↓
Human Review
```

This provides:

``` text
Safety
Accuracy
Trust
Auditability
```

------------------------------------------------------------------------

# 58. Judge Question: Why not just use an LLM?

Answer:

``` text
A general LLM can generate plausible text, but our problem requires
structured and validated enterprise data.

We therefore combine deterministic rules, master data, RAG,
specialized agents, confidence scoring and human review.

The LLM is one component, not the entire system.
```

------------------------------------------------------------------------

# 59. Judge Question: How do you prevent hallucination?

Answer:

``` text
We constrain the model using reference data, category schemas,
allowed LOV/UOM values, structured outputs and evidence requirements.

Unsupported information is returned as UNKNOWN rather than invented.
Low-confidence results are routed to human review.
```

------------------------------------------------------------------------

# 60. Judge Question: Why FastAPI?

Answer:

``` text
The AI/data layer is Python-based, and FastAPI gives us a clean,
typed and high-performance API layer that integrates naturally
with Pandas, LangGraph, LangChain, vector databases and LLM SDKs.
```

------------------------------------------------------------------------

# 61. Judge Question: Why React?

Answer:

``` text
The workflow is highly interactive: dashboards, batch progress,
product tables, filtering, evidence inspection and human review.

React makes these interfaces modular and responsive.
```

------------------------------------------------------------------------

# 62. Judge Question: Can it scale?

Answer:

``` text
The API layer is stateless, processing is separated into jobs,
and heavy AI work can run through worker queues.

We can horizontally scale workers without changing the user-facing
architecture.
```

------------------------------------------------------------------------

# 63. Judge Question: What happens when AI is wrong?

Answer:

``` text
The system does not blindly trust the model.

Every result is validated, assigned a confidence score and can be
routed to a human reviewer. Reviewer corrections are recorded
through the audit system.
```

------------------------------------------------------------------------

# 64. Judge Question: What happens when a product has no information?

Answer:

``` text
We do not hallucinate.

The system returns UNKNOWN for unsupported fields and routes the
record for review if the field is important.
```

------------------------------------------------------------------------

# 65. Judge Question: How is this different from traditional ETL?

Answer:

``` text
Traditional ETL is excellent for deterministic transformations,
but product enrichment often requires semantic interpretation,
classification, research and extraction from semi-structured data.

Our architecture combines deterministic ETL with agentic AI,
RAG and human review.
```

------------------------------------------------------------------------

# 66. Judge Question: Why multiple agents?

Answer:

``` text
Specialization makes the workflow easier to control, test and debug.

If classification is wrong, we can improve the classification agent
without changing attribute extraction or content generation.
```

------------------------------------------------------------------------

# 67. Risks and Mitigations

  Risk                   Impact   Mitigation
  ---------------------- -------- ----------------------
  LLM hallucination      High     RAG + validation
  Wrong taxonomy         High     Taxonomy constraints
  Invalid UOM            Medium   UOM validator
  API failure            Medium   Retry
  Rate limit             Medium   Backoff + queue
  Bad input file         Medium   Pre-validation
  Long processing time   Medium   Async workers
  Data leakage           High     Secret management
  Duplicate records      Medium   Identity resolution
  Wrong evidence         High     Source tracking

------------------------------------------------------------------------

# 68. Hackathon MVP Scope

If time is limited, implement only:

``` text
1. Login
2. Upload CSV
3. Product cleaning
4. Identity resolution
5. Classification
6. RAG
7. Attribute extraction
8. UOM/LOV normalization
9. Confidence
10. Review queue
11. Dashboard
12. Export
```

Do not spend the first day on advanced infrastructure.

------------------------------------------------------------------------

# 69. Minimum Demo Architecture

``` text
React
  ↓
FastAPI
  ↓
Python Pipeline
  ↓
LangGraph
  ↓
Gemini
  ↓
ChromaDB
  ↓
SQLite/PostgreSQL
  ↓
CSV Export
```

This is enough for a strong hackathon MVP.

------------------------------------------------------------------------

# 70. Definition of Done

A feature is complete only when:

``` text
Code exists
    +
API works
    +
UI works
    +
Validation exists
    +
Error state exists
    +
Test exists
    +
Documentation exists
```

------------------------------------------------------------------------

# 71. Final Implementation Checklist

## Project Setup

-   [ ] Git repository
-   [ ] Frontend initialized
-   [ ] Backend initialized
-   [ ] `.env.example`
-   [ ] README
-   [ ] Docker configuration

## Frontend

-   [ ] Login
-   [ ] Dashboard
-   [ ] Upload
-   [ ] Job monitor
-   [ ] Product table
-   [ ] Product details
-   [ ] Review queue
-   [ ] Metrics
-   [ ] Export

## Backend

-   [ ] FastAPI
-   [ ] Authentication
-   [ ] Upload endpoint
-   [ ] Job endpoints
-   [ ] Product endpoints
-   [ ] Review endpoints
-   [ ] Metrics endpoint
-   [ ] Export endpoint

## AI

-   [ ] Identity agent
-   [ ] Classification agent
-   [ ] Research agent
-   [ ] Attribute agent
-   [ ] Normalization
-   [ ] Content generation
-   [ ] Validation
-   [ ] Confidence

## RAG

-   [ ] Documents
-   [ ] Chunking
-   [ ] Embeddings
-   [ ] Vector store
-   [ ] Retriever
-   [ ] Evidence references

## Data

-   [ ] Canonical model
-   [ ] Product table
-   [ ] Attribute table
-   [ ] Source table
-   [ ] Review table
-   [ ] Audit table

## Quality

-   [ ] Validation
-   [ ] Golden dataset
-   [ ] Evaluation script
-   [ ] Regression tests
-   [ ] Error handling

## Deployment

-   [ ] Docker
-   [ ] Environment variables
-   [ ] Production database
-   [ ] Deployment
-   [ ] Monitoring

------------------------------------------------------------------------

# 72. Suggested Repository Structure

``` text
unihack/
│
├── frontend/
├── backend/
├── data/
├── prompts/
├── evaluation/
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── FRONTEND_BACKEND_FLOW.md
│   └── REMAINING_DOCUMENTATION.md
│
├── tests/
├── docker-compose.yml
├── README.md
├── .gitignore
└── .env.example
```

------------------------------------------------------------------------

# 73. Final Architecture Principle

The project should be built around this principle:

``` text
                    PRODUCT DATA
                         │
                         ▼
                  DATA INGESTION
                         │
                         ▼
                     CLEANING
                         │
                         ▼
                IDENTITY RESOLUTION
                         │
                         ▼
                   CLASSIFICATION
                         │
                         ▼
                 EVIDENCE + RAG
                         │
                         ▼
                ATTRIBUTE EXTRACTION
                         │
                         ▼
                 LOV / UOM NORMALIZE
                         │
                         ▼
                CONTENT GENERATION
                         │
                         ▼
                    VALIDATION
                         │
                         ▼
                 CONFIDENCE SCORE
                         │
              ┌──────────┴──────────┐
              ▼                     ▼
        HIGH CONFIDENCE        LOW CONFIDENCE
              │                     │
              ▼                     ▼
        AUTO APPROVE          HUMAN REVIEW
              │                     │
              └──────────┬──────────┘
                         ▼
                 CANONICAL PRODUCT
                         │
                         ▼
                  QUALITY REPORT
                         │
                         ▼
                DELIVERY-READY FILE
```

This architecture gives the project five major strengths:

``` text
1. Automation
2. Accuracy
3. Explainability
4. Human Control
5. Scalability
```

------------------------------------------------------------------------

# 74. Final Hackathon One-Liner

> **An agentic AI-powered product data intelligence platform that
> transforms messy product information into validated, standardized,
> explainable and delivery-ready product records using specialized
> agents, RAG, deterministic validation and human-in-the-loop review.**
