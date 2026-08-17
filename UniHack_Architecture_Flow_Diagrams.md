# UniHack Product Intelligence Engine

# Architecture, Flow & Diagrams

**Project:** AI-Powered Product Intelligence for Industrial Commerce\
**Purpose:** Hackathon Architecture & Technical Design Reference\
**Version:** 1.0

------------------------------------------------------------------------

# 1. System Overview

The UniHack Product Intelligence Engine converts messy industrial
product information into standardized, validated, commerce-ready product
intelligence.

The system combines:

-   Data engineering
-   Master-data lookup
-   Controlled vocabularies
-   RAG
-   Agentic AI
-   LLM structured extraction
-   Deterministic validation
-   Confidence scoring
-   Human-in-the-loop review
-   Batch processing
-   252-column delivery generation

The core design principle is:

> **AI generates candidates, reference data constrains them, validation
> verifies them, and humans review uncertainty.**

------------------------------------------------------------------------

# 2. High-Level Architecture

``` mermaid
flowchart TB

    U[User / Catalog Manager] --> UI[React + TypeScript Dashboard]

    UI --> API[FastAPI Backend]

    API --> INGEST[File Ingestion Service]

    INGEST --> CLEAN[Data Cleaning & Normalization]

    CLEAN --> ORCH[Agentic Enrichment Orchestrator]

    ORCH --> ID[Product Identity Agent]
    ORCH --> CLASS[Classification Agent]
    ORCH --> RESEARCH[Research / Evidence Agent]
    ORCH --> ATTR[Attribute Extraction Agent]
    ORCH --> CONTENT[Description & Feature Agent]
    ORCH --> NORM[Normalization Agent]
    ORCH --> VALIDATE[Validation Agent]
    ORCH --> CONF[Confidence & Review Agent]

    ID --> MASTER[(Manufacturer / Brand Master)]
    CLASS --> TAX[(Taxonomy)]
    ATTR --> LOV[(LOV / Controlled Vocabulary)]
    NORM --> UOM[(UOM Master)]

    RESEARCH --> RAG[RAG Retrieval Layer]
    RAG --> VECTOR[(Vector Database)]
    RAG --> DOCS[(Reference Documents)]

    ORCH --> DB[(PostgreSQL / SQLite)]
    VALIDATE --> DB
    CONF --> DB

    CONF --> REVIEW{Confidence / Validation Check}

    REVIEW -->|High Confidence| APPROVE[Auto Approved]
    REVIEW -->|Low Confidence / Conflict| HUMAN[Human Review]

    HUMAN --> UI
    HUMAN --> DB

    APPROVE --> EXPORT[Delivery Generator]
    HUMAN --> EXPORT

    EXPORT --> CSV[252-Column Delivery CSV]
    EXPORT --> REPORT[Evaluation & Validation Report]

    API --> MONITOR[Job Monitoring]
    MONITOR --> UI
```

------------------------------------------------------------------------

# 3. Architecture Layers

The system is divided into seven major layers.

``` text
┌─────────────────────────────────────────────┐
│  1. Presentation Layer                      │
│     React + TypeScript + Tailwind            │
├─────────────────────────────────────────────┤
│  2. API Layer                               │
│     FastAPI + Pydantic                      │
├─────────────────────────────────────────────┤
│  3. Orchestration / Agent Layer             │
│     LangGraph + Specialized AI Agents       │
├─────────────────────────────────────────────┤
│  4. Intelligence Layer                     │
│     LLM + RAG + Embeddings                  │
├─────────────────────────────────────────────┤
│  5. Knowledge / Reference Layer             │
│     LOV + UOM + Taxonomy + Master Data      │
├─────────────────────────────────────────────┤
│  6. Validation & Governance Layer           │
│     Rules + Confidence + Human Review        │
├─────────────────────────────────────────────┤
│  7. Storage & Delivery Layer                │
│     DB + CSV/Excel + Reports                │
└─────────────────────────────────────────────┘
```

------------------------------------------------------------------------

# 4. Complete End-to-End Flow

``` mermaid
flowchart LR

    A[Raw CSV / XLSX] --> B[Upload]
    B --> C[Schema Validation]
    C --> D[Data Cleaning]
    D --> E[Placeholder Removal]
    E --> F[Product Identity]

    F --> G[Manufacturer Resolution]
    G --> H[Brand Resolution]

    H --> I[Product Classification]
    I --> J[Department / Class / Fine / Classpath]

    J --> K[Retrieve Category Rules]
    K --> L[Retrieve LOV + UOM]

    L --> M[Research / Evidence Retrieval]
    M --> N[RAG Context]

    N --> O[Attribute Extraction]
    O --> P[Value Normalization]
    P --> Q[Description Generation]

    Q --> R[Validation]
    R --> S[Confidence Scoring]

    S --> T{Pass?}

    T -->|Yes| U[Auto Approved]
    T -->|No| V[Human Review]

    V --> W[Reviewer Edit / Approve]
    W --> U

    U --> X[Delivery Schema Mapping]
    X --> Y[252-Column CSV]
    Y --> Z[Evaluation Report]
```

------------------------------------------------------------------------

# 5. Data Flow Diagram - Level 0

``` mermaid
flowchart TB

    USER[Catalog Manager]

    SYSTEM((UniHack Product Intelligence Engine))

    OUTPUT[Validated Product Catalog]

    REF[Reference Data]
    LLM[LLM / AI Models]
    SOURCES[Manufacturer Sources]

    USER -->|Raw Product File| SYSTEM

    REF -->|Rules / LOV / UOM / Taxonomy| SYSTEM
    LLM -->|Classification / Extraction / Generation| SYSTEM
    SOURCES -->|Evidence / Product Information| SYSTEM

    SYSTEM -->|Enriched Product Data| OUTPUT
    SYSTEM -->|Review Queue| USER
```

------------------------------------------------------------------------

# 6. Data Flow Diagram - Level 1

``` mermaid
flowchart TB

    A[Raw Product Dataset]

    B[1. Ingestion]
    C[2. Cleaning]
    D[3. Identity Resolution]
    E[4. Classification]
    F[5. Evidence Retrieval]
    G[6. Attribute Extraction]
    H[7. Normalization]
    I[8. Content Generation]
    J[9. Validation]
    K[10. Confidence]
    L[11. Human Review]
    M[12. Delivery Export]

    DB[(Product Database)]
    REF[(Reference Data)]
    RAG[(Vector DB)]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J --> K

    K -->|High Confidence| M
    K -->|Low Confidence| L
    L --> M

    REF --> D
    REF --> E
    REF --> H
    REF --> J

    F --> RAG
    G --> RAG

    D --> DB
    E --> DB
    G --> DB
    J --> DB
    K --> DB
    L --> DB

    M --> DB
```

------------------------------------------------------------------------

# 7. Agentic AI Architecture

The system should not use one giant prompt.

Instead, use specialized agents controlled by an orchestrator.

``` mermaid
flowchart TB

    INPUT[Product Record]

    ORCH[LangGraph Agent Orchestrator]

    A1[Product Analyzer]
    A2[Manufacturer / Brand Resolver]
    A3[Classification Agent]
    A4[Research Agent]
    A5[Attribute Extraction Agent]
    A6[Normalization Agent]
    A7[Description Agent]
    A8[Validation Agent]
    A9[Confidence Agent]

    INPUT --> ORCH

    ORCH --> A1
    A1 --> A2
    A2 --> A3
    A3 --> A4
    A4 --> A5
    A5 --> A6
    A6 --> A7
    A7 --> A8
    A8 --> A9

    A9 --> RESULT[Validated Product]
```

------------------------------------------------------------------------

# 8. Agent Responsibilities

## 8.1 Product Analyzer Agent

Input:

``` text
Mfg Part Number
Part Description
Brand Fields
Manufacturer Field
```

Output:

``` json
{
  "mpn": "PDSH4816AF",
  "keywords": [
    "dishwasher",
    "stainless steel"
  ],
  "candidate_product_type": "dishwasher"
}
```

------------------------------------------------------------------------

## 8.2 Manufacturer / Brand Resolver

Responsibilities:

-   Resolve manufacturer
-   Resolve brand
-   Remove placeholder brands
-   Detect manufacturer/brand conflicts
-   Match against master data

Flow:

``` text
Raw Manufacturer
      ↓
Normalize String
      ↓
Exact Master Match?
   /          \
 YES           NO
  |             |
Use Match    Fuzzy Match
                ↓
          Evidence Search
                ↓
          LLM Resolution
                ↓
           Human Review
```

------------------------------------------------------------------------

# 9. Classification Flow

``` mermaid
flowchart LR

    PRODUCT[Raw Product]

    PRODUCT --> KEYWORDS[Extract Keywords]

    KEYWORDS --> CANDIDATES[Candidate Categories]

    CANDIDATES --> TAXONOMY[Taxonomy Lookup]

    TAXONOMY --> LLM[Classification LLM]

    LLM --> VALIDATE[Validate Against Taxonomy]

    VALIDATE --> CLASS[Dept / Class / Fine / Classpath]
```

Example:

``` text
PDSH4816AF Dishwasher
        ↓
Appliance
        ↓
Kitchen Appliance
        ↓
Built-In Dishwasher
```

------------------------------------------------------------------------

# 10. RAG Architecture

RAG is used to give the LLM the correct business rules and reference
information.

``` mermaid
flowchart TB

    DOC1[Content Guidelines]
    DOC2[UOM Standards]
    DOC3[Manufacturer Master]
    DOC4[Brand Master]
    DOC5[LOV]
    DOC6[Taxonomy]
    DOC7[Category Specifications]

    DOC1 --> ING[Document Loader]
    DOC2 --> ING
    DOC3 --> ING
    DOC4 --> ING
    DOC5 --> ING
    DOC6 --> ING
    DOC7 --> ING

    ING --> CHUNK[Chunking]
    CHUNK --> EMB[Embedding Model]
    EMB --> VECTOR[(Chroma / Vector DB)]

    QUERY[Product + Category + Attribute Query]
    QUERY --> RETRIEVE[Similarity Retrieval]

    VECTOR --> RETRIEVE
    RETRIEVE --> CONTEXT[Relevant Context]

    CONTEXT --> LLM[LLM]
    LLM --> OUTPUT[Structured Output]
```

------------------------------------------------------------------------

# 11. RAG Query Example

For a dishwasher:

``` text
Query:

"Find allowed attributes and normalization rules for
Built-In Dishwashers, especially voltage, mounting,
wash cycles, sound level and dimensions."
```

Retrieved context:

``` text
Category:
Built-In Dishwashers

Allowed Attributes:
- Mounting
- Wash Cycles
- Voltage
- Sound Level
- Material
- Width
- Height
- Depth

Allowed UOM:
V
dBA
in
lb
```

The LLM then generates only within this context.

------------------------------------------------------------------------

# 12. Attribute Extraction Flow

``` mermaid
flowchart LR

    PRODUCT[Product + Evidence]
    PRODUCT --> SCHEMA[Category Attribute Schema]

    SCHEMA --> EXTRACT[LLM Structured Extraction]

    EXTRACT --> RAW[Raw Attributes]

    RAW --> NORMALIZE[Normalization]

    NORMALIZE --> LOV[LOV Validation]

    LOV --> UOM[UOM Validation]

    UOM --> RESULT[Validated Attributes]
```

Example:

``` json
{
  "label": "Sound Level",
  "value": "47",
  "uom": "dBA",
  "confidence": 0.97,
  "source": "manufacturer_spec_sheet",
  "validated": true
}
```

------------------------------------------------------------------------

# 13. Controlled Vocabulary Flow

The LLM should not freely invent attribute values.

``` text
LLM Output
    ↓
"Legs"
    ↓
LOV Lookup
    ↓
Canonical Value
    ↓
"Leg"
    ↓
Validation
    ↓
Approved
```

If no valid value exists:

``` text
LLM Output
    ↓
Unknown Value
    ↓
LOV Lookup
    ↓
No Match
    ↓
Needs Human Review
```

------------------------------------------------------------------------

# 14. UOM Normalization Flow

``` mermaid
flowchart LR

    RAW[Raw Measurement]

    RAW --> PARSE[Parse Number + Unit]

    PARSE --> MAP[UOM Mapping]

    MAP --> MASTER[Approved UOM Master]

    MASTER --> CONVERT[Convert Value]

    CONVERT --> FORMAT[Required Output Format]

    FORMAT --> RESULT[Normalized Measurement]
```

Example:

``` text
Input:
24 inches

Normalize:
24 + inches

Approved UOM:
in

Output:
24 | in
```

Another example:

``` text
50-1/4 in
      ↓
50.25
      ↓
50.25 | in
```

------------------------------------------------------------------------

# 15. Description Generation Architecture

Do not send raw data directly to the LLM and ask it to write everything.

Use:

``` text
Raw Data
   ↓
Validated Facts
   ↓
Content Rules
   ↓
Field-specific Prompt
   ↓
LLM
   ↓
Character Validation
   ↓
Final Description
```

Example:

``` mermaid
flowchart TB

    FACTS[Validated Product Facts]

    FACTS --> RULES[Content Guidelines]

    RULES --> MOBILE[Mobile Description]
    RULES --> INVOICE[Invoice Description]
    RULES --> SHORT[Short Description]
    RULES --> LONG[Long Description]
    RULES --> RETAIL[Retail Description]
    RULES --> MARKETING[Marketing Description]

    MOBILE --> VALIDATE[Content Validation]
    INVOICE --> VALIDATE
    SHORT --> VALIDATE
    LONG --> VALIDATE
    RETAIL --> VALIDATE
    MARKETING --> VALIDATE

    VALIDATE --> OUTPUT[Approved Content]
```

------------------------------------------------------------------------

# 16. Confidence Scoring Architecture

Confidence should be calculated per field, not only per product.

``` mermaid
flowchart TB

    E1[Master Data Match]
    E2[Manufacturer Evidence]
    E3[Document Evidence]
    E4[Multiple Sources]
    E5[LLM Extraction]
    E6[Validation Result]

    E1 --> SCORE[Confidence Engine]
    E2 --> SCORE
    E3 --> SCORE
    E4 --> SCORE
    E5 --> SCORE
    E6 --> SCORE

    SCORE --> HIGH{Confidence >= Threshold?}

    HIGH -->|Yes| AUTO[Auto Approve]
    HIGH -->|No| REVIEW[Human Review]
```

Suggested initial thresholds:

``` text
0.90 - 1.00 → High confidence
0.75 - 0.89 → Review depending on field
0.00 - 0.74 → Human review
```

These should be calibrated against the challenge's 200-item ground-truth
dataset.

------------------------------------------------------------------------

# 17. Human-in-the-Loop Architecture

``` mermaid
flowchart TB

    AI[AI Enrichment]

    AI --> VALIDATE[Validation]

    VALIDATE --> DECISION{Decision}

    DECISION -->|Pass| AUTO[Auto Approved]
    DECISION -->|Fail / Conflict| QUEUE[Review Queue]

    QUEUE --> REVIEWER[Human Reviewer]

    REVIEWER --> EDIT[Edit / Accept / Reject]

    EDIT --> FINAL[Final Approved Record]

    AUTO --> FINAL

    FINAL --> EXPORT[Delivery Export]
```

The reviewer should see:

``` text
Field:
BRAND_NAME

AI Value:
FRIGIDAIRE®

Confidence:
0.81

Reason:
Brand detected from manufacturer documentation.

Source:
Manufacturer product page

Action:
[Accept] [Edit] [Reject]
```

------------------------------------------------------------------------

# 18. Validation Architecture

Validation should happen after AI generation.

``` mermaid
flowchart TB

    DATA[AI Generated Product]

    DATA --> S1[Schema Validation]
    S1 --> S2[Required Field Validation]
    S2 --> S3[LOV Validation]
    S3 --> S4[UOM Validation]
    S4 --> S5[Character Limit Validation]
    S5 --> S6[Cross-Field Validation]
    S6 --> S7[Source / Evidence Validation]
    S7 --> S8[Confidence Calculation]

    S8 --> FINAL[Validated Product]
```

------------------------------------------------------------------------

# 19. Validation Rules

Examples:

### Rule 1 --- UOM

``` text
If ATTRIBUTE_VALUE exists
then ATTRIBUTE_UOM must be valid.
```

### Rule 2 --- LOV

``` text
If an attribute has an LOV:
generated value must exist in LOV.
```

### Rule 3 --- Dimensions

``` text
If LENGTH exists:
LENGTH_UOM must exist.
```

### Rule 4 --- Description

``` text
If SHORT_DESC has a maximum length:
SHORT_DESC.length <= maximum.
```

### Rule 5 --- Brand

``` text
BRAND_NAME must match approved brand master
or be flagged for review.
```

------------------------------------------------------------------------

# 20. Database Architecture

``` mermaid
erDiagram

    JOB ||--o{ PRODUCT : contains

    PRODUCT ||--o{ ATTRIBUTE : has
    PRODUCT ||--o{ SOURCE : references
    PRODUCT ||--o{ REVIEW : receives
    PRODUCT ||--o{ VALIDATION : has

    PRODUCT {
        string id
        string mpn
        string raw_description
        string manufacturer
        string brand
        string department
        string class
        string fine
        string classpath
        float confidence
        string status
    }

    ATTRIBUTE {
        string id
        string product_id
        string label
        string value
        string uom
        float confidence
        boolean validated
    }

    SOURCE {
        string id
        string product_id
        string url
        string source_type
        string evidence
    }

    REVIEW {
        string id
        string product_id
        string field
        string old_value
        string new_value
        string reviewer
        string status
    }

    VALIDATION {
        string id
        string product_id
        string field
        string rule
        boolean passed
        string message
    }

    JOB {
        string id
        string filename
        integer total_records
        integer processed
        integer failed
        string status
    }
```

------------------------------------------------------------------------

# 21. API Architecture

``` mermaid
flowchart LR

    FRONTEND[React Frontend]

    FRONTEND --> API[FastAPI]

    API --> AUTH[Authentication]
    API --> JOBS[Job Service]
    API --> PRODUCTS[Product Service]
    API --> REVIEW[Review Service]
    API --> EXPORT[Export Service]
    API --> METRICS[Metrics Service]

    JOBS --> DB[(Database)]
    PRODUCTS --> DB
    REVIEW --> DB
    EXPORT --> DB
    METRICS --> DB

    JOBS --> PIPELINE[AI Pipeline]
    PIPELINE --> LLM[LLM]
    PIPELINE --> RAG[RAG]
```

------------------------------------------------------------------------

# 22. Suggested API Endpoints

``` text
POST   /api/v1/upload
POST   /api/v1/jobs/{job_id}/process
GET    /api/v1/jobs/{job_id}
GET    /api/v1/jobs/{job_id}/products

GET    /api/v1/products/{product_id}
GET    /api/v1/products/{product_id}/evidence

PATCH  /api/v1/products/{product_id}

POST   /api/v1/products/{product_id}/approve
POST   /api/v1/products/{product_id}/reject

GET    /api/v1/jobs/{job_id}/export
GET    /api/v1/metrics/{job_id}
```

------------------------------------------------------------------------

# 23. Frontend Architecture

``` mermaid
flowchart TB

    APP[React Application]

    APP --> DASH[Dashboard]
    APP --> UPLOAD[Upload Page]
    APP --> JOB[Processing Monitor]
    APP --> REVIEW[Review Queue]
    APP --> PRODUCT[Product Detail]
    APP --> METRICS[Evaluation]
    APP --> SETTINGS[Settings]

    DASH --> API[FastAPI]
    UPLOAD --> API
    JOB --> API
    REVIEW --> API
    PRODUCT --> API
    METRICS --> API
    SETTINGS --> API
```

------------------------------------------------------------------------

# 24. Dashboard Flow

Dashboard should show:

``` text
┌──────────────────────────────────────────────┐
│           UNIHACK PRODUCT INTELLIGENCE       │
├────────────┬────────────┬────────────┬───────┤
│ Products   │ Approved   │ Review     │ Failed│
│ 1,000      │ 820        │ 160        │ 20    │
├────────────┴────────────┴────────────┴───────┤
│                                              │
│ Processing Progress                          │
│ ████████████████████░░░░ 82%                │
│                                              │
├──────────────────────────────────────────────┤
│ Category Distribution                        │
│                                              │
│ Dishwasher     ██████████                    │
│ Fittings       ███████                       │
│ Faucets        █████                         │
│ Other          ███                           │
├──────────────────────────────────────────────┤
│ Quality Metrics                              │
│                                              │
│ Classification Accuracy     96.8%            │
│ Attribute Accuracy          94.2%            │
│ LOV Compliance              99.1%            │
│ UOM Compliance              99.7%            │
└──────────────────────────────────────────────┘
```

------------------------------------------------------------------------

# 25. Product Review Screen

``` text
┌─────────────────────────────────────────────────────┐
│ PRODUCT REVIEW                                      │
├───────────────────────┬─────────────────────────────┤
│ RAW INPUT             │ AI ENRICHED RESULT          │
├───────────────────────┼─────────────────────────────┤
│ MPN                   │ PDSH4816AF                   │
│ Dishwasher SS         │ FRIGIDAIRE®                  │
│ Brand: Unbranded      │ Manufacturer: FRIGIDAIRE    │
│                       │ Category: Dishwasher         │
├───────────────────────┴─────────────────────────────┤
│ ATTRIBUTES                                          │
│                                                     │
│ Voltage       120 V              ✓ 98%              │
│ Sound Level   47 dBA             ✓ 96%              │
│ Mounting      Leg                ✓ 94%              │
│ Wash Cycles   5                  ✓ 99%              │
├─────────────────────────────────────────────────────┤
│ EVIDENCE                                            │
│ Manufacturer Source                                 │
│ Specification Document                              │
├─────────────────────────────────────────────────────┤
│ [ ACCEPT ] [ EDIT ] [ REJECT ]                     │
└─────────────────────────────────────────────────────┘
```

------------------------------------------------------------------------

# 26. Processing Job Flow

``` mermaid
stateDiagram-v2

    [*] --> QUEUED

    QUEUED --> VALIDATING
    VALIDATING --> PROCESSING

    PROCESSING --> CLEANING
    CLEANING --> CLASSIFICATION
    CLASSIFICATION --> RESEARCH
    RESEARCH --> EXTRACTION
    EXTRACTION --> NORMALIZATION
    NORMALIZATION --> GENERATION
    GENERATION --> VALIDATION
    VALIDATION --> CONFIDENCE

    CONFIDENCE --> COMPLETED: Passed
    CONFIDENCE --> REVIEW_REQUIRED: Low Confidence

    REVIEW_REQUIRED --> HUMAN_REVIEW
    HUMAN_REVIEW --> COMPLETED

    VALIDATING --> FAILED: Invalid Input
    PROCESSING --> FAILED: Critical Error

    COMPLETED --> [*]
    FAILED --> [*]
```

------------------------------------------------------------------------

# 27. Product Enrichment State Machine

``` text
RAW
 ↓
CLEANED
 ↓
IDENTIFIED
 ↓
CLASSIFIED
 ↓
RESEARCHED
 ↓
EXTRACTED
 ↓
NORMALIZED
 ↓
GENERATED
 ↓
VALIDATED
 ↓
CONFIDENCE_CHECKED
 ↓
 ┌───────────────────┐
 │                   │
AUTO_APPROVED     REVIEW_REQUIRED
 │                   │
 └─────────┬─────────┘
           ↓
        FINALIZED
           ↓
        EXPORTED
```

------------------------------------------------------------------------

# 28. 252-Column Delivery Mapping

The internal product object should NOT be directly tied to raw
spreadsheet column positions.

Use an intermediate canonical model.

``` mermaid
flowchart LR

    RAW[Raw Input Schema]

    RAW --> CANONICAL[Canonical Product Model]

    CANONICAL --> IDENTITY[Identity]
    CANONICAL --> CLASSIFICATION[Classification]
    CANONICAL --> CONTENT[Content]
    CANONICAL --> ATTRIBUTES[Attributes]
    CANONICAL --> DIMENSIONS[Dimensions]
    CANONICAL --> ASSETS[Assets]
    CANONICAL --> SOURCES[Sources]
    CANONICAL --> METADATA[Metadata]

    IDENTITY --> DELIVERY[Delivery Mapper]
    CLASSIFICATION --> DELIVERY
    CONTENT --> DELIVERY
    ATTRIBUTES --> DELIVERY
    DIMENSIONS --> DELIVERY
    ASSETS --> DELIVERY
    SOURCES --> DELIVERY
    METADATA --> DELIVERY

    DELIVERY --> OUTPUT[252-Column Output]
```

This architecture is important because it prevents the AI logic from
becoming dependent on spreadsheet column positions.

------------------------------------------------------------------------

# 29. Canonical Product Object

``` json
{
  "identity": {
    "mpn": "PDSH4816AF",
    "manufacturer": "FRIGIDAIRE",
    "brand": "FRIGIDAIRE"
  },

  "classification": {
    "department": "Appliances",
    "class": "Kitchen Appliances",
    "fine": "Built-In Dishwashers",
    "classpath": "Appliances > Consumer Electronics > Kitchen Appliances > Built-In Dishwashers"
  },

  "descriptions": {
    "invoice": "...",
    "mobile": "...",
    "short": "...",
    "long": "...",
    "retail": "...",
    "marketing": "..."
  },

  "attributes": [
    {
      "label": "Voltage",
      "value": "120",
      "uom": "V",
      "confidence": 0.98
    }
  ],

  "dimensions": {
    "width": {
      "value": "24",
      "uom": "in"
    }
  },

  "sources": [
    {
      "url": "manufacturer-url",
      "type": "manufacturer",
      "evidence": "..."
    }
  ],

  "validation": {
    "status": "passed"
  },

  "review": {
    "required": false
  }
}
```

------------------------------------------------------------------------

# 30. Batch Processing Architecture

For 1,000+ records, process products independently.

``` mermaid
flowchart TB

    FILE[1000 Product File]

    FILE --> SPLIT[Batch Splitter]

    SPLIT --> B1[Batch 1]
    SPLIT --> B2[Batch 2]
    SPLIT --> B3[Batch 3]
    SPLIT --> BN[Batch N]

    B1 --> W1[Worker]
    B2 --> W2[Worker]
    B3 --> W3[Worker]
    BN --> WN[Worker]

    W1 --> DB[(Database)]
    W2 --> DB
    W3 --> DB
    WN --> DB

    DB --> MERGE[Result Aggregator]

    MERGE --> VALIDATE[Final Validation]

    VALIDATE --> EXPORT[Delivery CSV]
```

------------------------------------------------------------------------

# 31. Recommended Processing Strategy

Do not process everything with the LLM.

Use a layered approach:

``` text
LEVEL 1
Deterministic Rules
       ↓
LEVEL 2
Exact / Fuzzy Master Lookup
       ↓
LEVEL 3
RAG Retrieval
       ↓
LEVEL 4
LLM Reasoning
       ↓
LEVEL 5
Human Review
```

This improves:

-   Accuracy
-   Cost
-   Latency
-   Explainability

------------------------------------------------------------------------

# 32. Caching Architecture

``` mermaid
flowchart LR

    REQUEST[Enrichment Request]

    REQUEST --> CACHE{Cache Hit?}

    CACHE -->|Yes| RESULT[Cached Result]

    CACHE -->|No| PROCESS[AI Pipeline]

    PROCESS --> STORE[Store Result]

    STORE --> RESULT
```

Cache candidates:

``` text
Manufacturer resolution
Brand resolution
Product URL
UOM conversion
LOV mapping
Category rules
Repeated MPN research
Embeddings
```

------------------------------------------------------------------------

# 33. Error Handling Flow

``` mermaid
flowchart TB

    REQUEST[Pipeline Step]

    REQUEST --> SUCCESS{Success?}

    SUCCESS -->|Yes| NEXT[Next Step]

    SUCCESS -->|No| RETRY{Retry Available?}

    RETRY -->|Yes| RETRY_STEP[Retry]

    RETRY_STEP --> REQUEST

    RETRY -->|No| FALLBACK{Fallback Available?}

    FALLBACK -->|Yes| FALLBACK_STEP[Fallback Method]

    FALLBACK_STEP --> NEXT

    FALLBACK -->|No| REVIEW[Human Review / Error Queue]
```

------------------------------------------------------------------------

# 34. Observability Architecture

Every product should have an audit trail.

``` text
JOB ID
PRODUCT ID
AGENT
MODEL
PROMPT VERSION
SOURCE
TIMESTAMP
LATENCY
TOKEN USAGE
CONFIDENCE
VALIDATION RESULT
REVIEW RESULT
```

Example:

``` json
{
  "product_id": "PDSH4816AF",
  "agent": "attribute_extraction",
  "model": "LLM",
  "confidence": 0.96,
  "validation": "passed",
  "latency_ms": 1240
}
```

------------------------------------------------------------------------

# 35. Security Architecture

``` mermaid
flowchart TB

    USER[User]

    USER --> AUTH[Authentication]

    AUTH --> API[FastAPI]

    API --> VALIDATE[Input Validation]

    VALIDATE --> PROCESS[Processing]

    PROCESS --> SECRET[Environment Secrets]

    PROCESS --> DB[(Database)]

    PROCESS --> EXTERNAL[External Sources]

    EXTERNAL --> SANITIZE[URL / Response Validation]

    SANITIZE --> PROCESS
```

Security principles:

-   Never expose API keys in frontend.
-   Use `.env` for secrets.
-   Validate uploaded files.
-   Limit upload size.
-   Sanitize file names.
-   Validate external URLs.
-   Never execute uploaded code.
-   Log failures without exposing secrets.

------------------------------------------------------------------------

# 36. Recommended Folder Architecture

``` text
unihack-product-intelligence/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   │
│   │   ├── api/
│   │   │   ├── routes_upload.py
│   │   │   ├── routes_jobs.py
│   │   │   ├── routes_products.py
│   │   │   ├── routes_review.py
│   │   │   └── routes_metrics.py
│   │   │
│   │   ├── agents/
│   │   │   ├── product_analyzer.py
│   │   │   ├── identity_agent.py
│   │   │   ├── classification_agent.py
│   │   │   ├── research_agent.py
│   │   │   ├── attribute_agent.py
│   │   │   ├── normalization_agent.py
│   │   │   ├── description_agent.py
│   │   │   ├── validation_agent.py
│   │   │   └── confidence_agent.py
│   │   │
│   │   ├── pipeline/
│   │   │   ├── orchestrator.py
│   │   │   ├── ingestion.py
│   │   │   ├── cleaning.py
│   │   │   └── exporter.py
│   │   │
│   │   ├── rag/
│   │   │   ├── embeddings.py
│   │   │   ├── retriever.py
│   │   │   └── vector_store.py
│   │   │
│   │   ├── validation/
│   │   │   ├── schema.py
│   │   │   ├── lov.py
│   │   │   ├── uom.py
│   │   │   └── content_rules.py
│   │   │
│   │   ├── models/
│   │   │   ├── product.py
│   │   │   ├── attribute.py
│   │   │   └── job.py
│   │   │
│   │   └── services/
│   │       ├── database.py
│   │       ├── source_service.py
│   │       └── metrics_service.py
│   │
│   ├── tests/
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── App.tsx
│   │
│   ├── package.json
│   └── vite.config.ts
│
├── data/
│   ├── raw/
│   ├── reference/
│   ├── processed/
│   └── output/
│
├── notebooks/
│
├── docs/
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

------------------------------------------------------------------------

# 37. Hackathon MVP Architecture

If time is limited, use this simplified architecture:

``` mermaid
flowchart TB

    UI[React Dashboard]
    API[FastAPI]

    UI --> API

    API --> PIPELINE[Python Enrichment Pipeline]

    PIPELINE --> PANDAS[Pandas Cleaning]

    PIPELINE --> MASTER[(Reference Excel Files)]

    PIPELINE --> LLM[Gemini / LLM]

    PIPELINE --> CHROMA[(ChromaDB)]

    PIPELINE --> VALIDATOR[Rule Validator]

    VALIDATOR --> DB[(SQLite)]

    DB --> API

    API --> UI

    VALIDATOR --> EXPORT[252-Column CSV]
```

Recommended MVP stack:

``` text
Frontend:
React + TypeScript + Tailwind

Backend:
FastAPI

Data:
Pandas + OpenPyXL

AI:
Gemini / Structured LLM

Agents:
LangGraph

RAG:
ChromaDB

Database:
SQLite

Charts:
Recharts
```

------------------------------------------------------------------------

# 38. Full Production Architecture

``` mermaid
flowchart TB

    USER[Users]

    USER --> CDN[Frontend / CDN]
    CDN --> UI[React App]

    UI --> GATEWAY[API Gateway]

    GATEWAY --> API[FastAPI Services]

    API --> QUEUE[Redis / Message Queue]

    QUEUE --> WORKERS[Async Enrichment Workers]

    WORKERS --> AGENTS[LangGraph Agents]

    AGENTS --> LLM[LLM Provider]

    AGENTS --> RAG[RAG Service]

    RAG --> VECTOR[(Vector Database)]

    AGENTS --> SOURCES[Evidence Sources]

    WORKERS --> POSTGRES[(PostgreSQL)]

    WORKERS --> OBJECT[(Object Storage)]

    POSTGRES --> METRICS[Analytics / Metrics]

    METRICS --> UI

    WORKERS --> EXPORT[Export Service]

    EXPORT --> OBJECT
```

------------------------------------------------------------------------

# 39. Architecture Decision: Why Hybrid AI?

A pure LLM architecture is risky.

``` text
Pure LLM
    ↓
Fast
    ↓
But:
- Hallucination
- Invalid values
- Wrong units
- Inconsistent output
- Poor traceability
```

Hybrid architecture:

``` text
Rules
+
Master Data
+
RAG
+
LLM
+
Validation
+
Human Review
```

Result:

``` text
Higher Accuracy
Higher Explainability
Lower Cost
Better Consistency
```

------------------------------------------------------------------------

# 40. Complete Golden Flow

This is the flow to show judges.

``` text
                 ┌─────────────────────┐
                 │   RAW PRODUCT DATA  │
                 └──────────┬──────────┘
                            ↓
                 ┌─────────────────────┐
                 │   DATA CLEANING     │
                 └──────────┬──────────┘
                            ↓
                 ┌─────────────────────┐
                 │ IDENTITY RESOLUTION │
                 │ Brand + Manufacturer│
                 └──────────┬──────────┘
                            ↓
                 ┌─────────────────────┐
                 │   CLASSIFICATION     │
                 │ Dept/Class/Fine      │
                 └──────────┬──────────┘
                            ↓
                 ┌─────────────────────┐
                 │     RAG RETRIEVAL    │
                 │ Rules + LOV + UOM    │
                 └──────────┬──────────┘
                            ↓
                 ┌─────────────────────┐
                 │ ATTRIBUTE EXTRACTION │
                 └──────────┬──────────┘
                            ↓
                 ┌─────────────────────┐
                 │ NORMALIZATION        │
                 │ UOM + LOV + Values   │
                 └──────────┬──────────┘
                            ↓
                 ┌─────────────────────┐
                 │ CONTENT GENERATION   │
                 │ Descriptions/Features│
                 └──────────┬──────────┘
                            ↓
                 ┌─────────────────────┐
                 │ VALIDATION ENGINE    │
                 └──────────┬──────────┘
                            ↓
                 ┌─────────────────────┐
                 │ CONFIDENCE SCORING   │
                 └──────────┬──────────┘
                            ↓
                    ┌───────┴────────┐
                    ↓                ↓
             HIGH CONFIDENCE    LOW CONFIDENCE
                    ↓                ↓
              AUTO APPROVE       HUMAN REVIEW
                    ↓                ↓
                    └───────┬────────┘
                            ↓
                 ┌─────────────────────┐
                 │ DELIVERY MAPPER     │
                 └──────────┬──────────┘
                            ↓
                 ┌─────────────────────┐
                 │ 252-COLUMN OUTPUT   │
                 └──────────┬──────────┘
                            ↓
                 ┌─────────────────────┐
                 │ EVALUATION REPORT   │
                 └─────────────────────┘
```

------------------------------------------------------------------------

# 41. Hackathon Presentation Architecture Diagram

Use this simplified diagram in the PPT:

``` text
                    UNIHACK
           PRODUCT INTELLIGENCE ENGINE

                        USER
                         │
                         ▼
                ┌────────────────┐
                │   React UI     │
                └───────┬────────┘
                        ▼
                ┌────────────────┐
                │    FastAPI     │
                └───────┬────────┘
                        ▼
              ┌─────────────────────┐
              │ Agentic AI Pipeline │
              └──────────┬──────────┘
                         │
        ┌────────────────┼────────────────┐
        ▼                ▼                ▼
   Classification     Research       Extraction
        │                │                │
        └────────────────┼────────────────┘
                         ▼
                  ┌─────────────┐
                  │ RAG + LLM   │
                  └──────┬──────┘
                         ▼
                  ┌─────────────┐
                  │ Validation  │
                  │ LOV + UOM   │
                  └──────┬──────┘
                         ▼
                  ┌─────────────┐
                  │ Confidence  │
                  └──────┬──────┘
                         ▼
                  Human Review
                         │
                         ▼
                ┌────────────────┐
                │ 252-Column CSV │
                └────────────────┘
```

------------------------------------------------------------------------

# 42. Judge-Friendly Explanation

If judges ask:

### "What is your architecture?"

Answer:

> "Our architecture is a hybrid Agentic AI pipeline. FastAPI handles
> ingestion and orchestration, specialized agents perform identity
> resolution, classification, research, attribute extraction and content
> generation. RAG provides the agents with category-specific rules,
> LOVs, UOM standards and reference documents. A deterministic
> validation engine checks every generated field, while confidence
> scoring routes uncertain records to a human reviewer. Finally, a
> canonical product model maps the validated result into the required
> 252-column delivery schema."

### "Why not just use an LLM?"

Answer:

> "Because this is a data-quality problem, not a chatbot problem. The
> LLM is useful for semantic understanding, but it cannot be trusted to
> freely invent units, brands or controlled vocabulary values. We
> therefore constrain generation with reference data and validate the
> result deterministically."

### "How do you prevent hallucination?"

Answer:

> "We use evidence-first extraction, RAG, controlled vocabularies,
> manufacturer master data, UOM validation, source tracking and
> confidence-based human review. Unsupported information is left empty
> or flagged instead of being invented."

### "How does it scale?"

Answer:

> "Products are processed independently through asynchronous workers.
> Reference data and repeated research are cached, deterministic
> operations are performed without LLM calls, and only ambiguous tasks
> invoke the expensive reasoning layer."

------------------------------------------------------------------------

# 43. Most Important Design Rule

Never build this:

``` text
CSV
 ↓
LLM
 ↓
CSV
```

Build this:

``` text
CSV
 ↓
Clean
 ↓
Master Data
 ↓
Taxonomy
 ↓
RAG
 ↓
Specialized Agents
 ↓
Structured Output
 ↓
Normalization
 ↓
Validation
 ↓
Confidence
 ↓
Human Review
 ↓
Canonical Product Model
 ↓
252-Column Delivery
```

That is the architecture that makes the project look like a serious
**Agentic AI + Data Engineering + Product Intelligence** solution rather
than a simple LLM wrapper.

------------------------------------------------------------------------

# 44. Final Architecture Summary

``` text
                    ┌───────────────────────┐
                    │       FRONTEND        │
                    │ React + TypeScript    │
                    └───────────┬───────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │        FASTAPI        │
                    │ API + Job Management  │
                    └───────────┬───────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   AGENT ORCHESTRATOR  │
                    │       LangGraph       │
                    └───────────┬───────────┘
                                │
       ┌────────────────────────┼────────────────────────┐
       │                        │                        │
       ▼                        ▼                        ▼
┌─────────────┐          ┌─────────────┐          ┌─────────────┐
│ Master Data │          │     RAG     │          │     LLM     │
│ LOV / UOM   │          │ Vector DB   │          │ AI Agents   │
│ Taxonomy    │          │ Documents   │          │             │
└──────┬──────┘          └──────┬──────┘          └──────┬──────┘
       │                        │                        │
       └────────────────────────┼────────────────────────┘
                                ▼
                    ┌───────────────────────┐
                    │    VALIDATION ENGINE  │
                    │ Schema / LOV / UOM    │
                    └───────────┬───────────┘
                                ▼
                    ┌───────────────────────┐
                    │ CONFIDENCE + REVIEW   │
                    └───────────┬───────────┘
                                ▼
                    ┌───────────────────────┐
                    │ CANONICAL PRODUCT     │
                    │       MODEL           │
                    └───────────┬───────────┘
                                ▼
                    ┌───────────────────────┐
                    │ 252-COLUMN DELIVERY   │
                    │ CSV / Excel / Report  │
                    └───────────────────────┘
```

------------------------------------------------------------------------

# 45. Implementation Order

Build the project in this exact order:

``` text
STEP 1
Understand datasets + reference files

STEP 2
Create canonical Product model

STEP 3
Build CSV/XLSX ingestion

STEP 4
Build cleaning + placeholder removal

STEP 5
Build manufacturer/brand matching

STEP 6
Build one category classifier

STEP 7
Build LOV/UOM lookup

STEP 8
Build RAG

STEP 9
Build attribute extraction agent

STEP 10
Build description generation

STEP 11
Build validation engine

STEP 12
Build confidence scoring

STEP 13
Build human review UI

STEP 14
Build 252-column exporter

STEP 15
Build dashboard + metrics

STEP 16
Test against 200-item ground truth

STEP 17
Scale to 1000 items

STEP 18
Prepare hackathon demo
```

------------------------------------------------------------------------

# 46. Golden MVP

If the hackathon deadline is close, the minimum impressive product
should demonstrate:

``` text
1 category
        ↓
50-100 products
        ↓
Identity Resolution
        ↓
Classification
        ↓
RAG
        ↓
10-20 important attributes
        ↓
LOV + UOM validation
        ↓
Description generation
        ↓
Evidence
        ↓
Confidence
        ↓
Human Review
        ↓
252-column export
        ↓
Evaluation dashboard
```

This is much stronger than claiming support for 1,000 products while
producing unreliable output.
