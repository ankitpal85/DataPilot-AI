# DataPilot AI — Architecture & Data Workflow Specification

This document presents the complete system architecture, data processing pipeline, multi-agent workflow, and human-in-the-loop review mechanism for **DataPilot AI (UniHack Product Intelligence Engine)**.

---

## 1. High-Level System Architecture

```mermaid
flowchart TB
    subgraph PRESENTATION["Presentation Layer (React 19 + TypeScript + Vite)"]
        UI_DASH["Executive Dashboard (/)\n• KPI Metrics Cards\n• Recharts Analytics"]
        UI_CATALOG["Catalog Inspector (/products)\n• Search & Filtering\n• 252-Column Drawer"]
        UI_REVIEW["Human Review Queue (/review)\n• Low-Confidence Items\n• 1-Click Verification"]
        UI_UPLOAD["Drag & Drop Uploader (/upload)\n• CSV File Ingestion"]
        UI_METRICS["Quality Report (/metrics)\n• Coverage Metrics\n• Agent Performance"]
        UI_SETTINGS["Settings Modal (/settings)\n• Gemini API Key Config"]

        ZUSTAND["Zustand Global State Store (appStore.ts)"]
        AXIOS["Axios API Client (services/api.ts)"]

        UI_DASH & UI_CATALOG & UI_REVIEW & UI_UPLOAD & UI_METRICS & UI_SETTINGS --> ZUSTAND
        ZUSTAND --> AXIOS
    end

    subgraph API_LAYER["REST API Layer (FastAPI + Python 3.11)"]
        FASTAPI["FastAPI Application (main.py)"]
        ROUTES["API Routes:\n• GET/POST /api/upload\n• GET/PUT /api/products\n• GET /api/evaluation-report\n• GET/POST /api/settings\n• GET /api/export"]
        FASTAPI --> ROUTES
    end

    subgraph ENGINE["8-Stage Agentic Enrichment Pipeline (enrichment_engine.py)"]
        AGENT1["1. Product Identity Agent\n• MFR & Brand Resolution"]
        AGENT2["2. Classification Agent\n• Taxonomy & UNSPSC"]
        AGENT3["3. Research / RAG Agent\n• Evidence Links & Specs"]
        AGENT4["4. 50-Attribute Agent\n• Triplet Parsing"]
        AGENT5["5. Content & Features Agent\n• 7x Descriptions + 20 Features"]
        AGENT6["6. Normalization Agent\n• Dimensions & UOM Conversion"]
        AGENT7["7. Validation Agent\n• Prop 65 & RoHS Rules"]
        AGENT8["8. Confidence Agent\n• Multi-Factor Scoring Formula"]

        AGENT1 --> AGENT2 --> AGENT3 --> AGENT4 --> AGENT5 --> AGENT6 --> AGENT7 --> AGENT8
    end

    subgraph HYBRID_AI["Hybrid Execution Engine"]
        RULES["Deterministic Rule Engine\n• Regex & Master Data Maps\n• Offline / Sub-Millisecond Speed"]
        GEMINI["Google Gemini API (google-genai)\n• Live Generative Extraction"]
    end

    subgraph PERSISTENCE["Data & Storage Layer"]
        SQLITE[("SQLite Database\n(datapilot.db)")]
        DELIVERY["252-Column CSV Generator\n(export_to_csv_bytes)"]
    end

    AXIOS -->|HTTP REST| FASTAPI
    ROUTES --> ENGINE
    ENGINE --> RULES
    ENGINE -.->|Optional Key| GEMINI
    FASTAPI --> SQLITE
    ENGINE --> DELIVERY
```

---

## 2. 8-Stage Agent Pipeline Workflow

```mermaid
sequenceDiagram
    autonumber
    participant Client as React Dashboard
    participant API as FastAPI Backend
    participant Pipe as Enrichment Engine
    participant Agents as 8-Agent Pipeline
    participant DB as SQLite DB

    Client->>API: POST /api/upload (Raw CSV File)
    API->>Pipe: process_csv_dataset(csv_text)
    
    loop For Each Raw Product Record
        Pipe->>Agents: 1. Identity Agent (Clean MFR & Brand)
        Pipe->>Agents: 2. Classification Agent (Assign Taxonomy & UNSPSC)
        Pipe->>Agents: 3. Research RAG Agent (Generate MFR URLs & Spec PDFs)
        Pipe->>Agents: 4. 50-Attribute Triplet Extraction (Label, Value, UOM)
        Pipe->>Agents: 5. Content Agent (Generate 7 Descriptions & 20 Features)
        Pipe->>Agents: 6. Normalization Agent (Normalize Length, Weight, UOM)
        Pipe->>Agents: 7. Validation Agent (Validate Prop 65, RoHS, ANSI)
        Pipe->>Agents: 8. Confidence Agent (Calculate Multi-Factor Score)
        
        Agents-->>Pipe: Enriched 252-Column Dictionary
    end

    Pipe->>DB: Save Enriched Products to SQLite
    Pipe-->>API: Enriched Records + Summary Statistics
    API-->>Client: 200 OK (Stats + Product List)
```

---

## 3. Human-in-the-Loop Review Queue Workflow

```mermaid
flowchart TD
    START["Raw Record Processed by 8 Agents"] --> CONF_CHECK{"Calculate Multi-Factor Confidence Score\n(Evidence 25% + Master 20% + Rule 20% + Field 20% + LLM 15%)"}

    CONF_CHECK -->|Confidence >= 85%| AUTO_APPROVE["Status: VALIDATED 🟢\nAuto-Approved for 252-Column Export"]
    CONF_CHECK -->|Confidence < 85%| HUMAN_QUEUE["Status: NEEDS_REVIEW 🟡\nRouted to Review Queue (/review)"]

    HUMAN_QUEUE --> REVIEWER["Human Reviewer Inspects Item"]
    REVIEWER --> EDIT_ACTION["Reviewer Action:\n• Edit Manufacturer or Brand\n• Modify 50 Attribute Triplets\n• Adjust Classpath or Descriptions"]

    EDIT_ACTION --> SAVE_APPROVE["Click 'Save Changes & Approve'"]
    SAVE_APPROVE --> RECALC["Set Confidence = 100%\nSet Status = HUMAN_APPROVED 🟢"]
    RECALC --> AUTO_APPROVE
```

---

## 4. 252-Column Delivery Schema Mapping

```mermaid
classDiagram
    class EnrichedProduct {
        +String Mfg_Part_Num
        +String MANUFACTURER_NAME
        +String BRAND_NAME
        +String Classpath
        +String UNSPSC
        +String SHORT_DESC
        +String LONG_DESC1
        +String MOBILE_DESC
        +String INVOICE_DESC
        +String RETAIL_DESC
        +String MARKETING_DESCRIPTION
        +String Product_Name
        +String ITEM_FEATURES_1_to_20
        +String ATTRIBUTE_LABEL_1_to_50
        +String ATTRIBUTE_VALUE_1_to_50
        +String ATTRIBUTE_UOM_1_to_50
        +String UPC
        +String EAN
        +String GTIN
        +String LENGTH_WIDTH_HEIGHT_WEIGHT
        +String MFR_URL
        +String Spec_Sheet_URL
        +String SDS_URL
        +Float _confidence
        +Boolean _needs_review
        +String _validation_status
    }
```

---

## 5. Summary of System Layers

| Layer | Technology | Key Responsibility |
|---|---|---|
| **Frontend** | React 19 + TypeScript + Vite + TailwindCSS | Interactive multi-page UI (`/`, `/upload`, `/products`, `/review`, `/metrics`, `/settings`) |
| **State & API** | Zustand + Axios | Centralized store & asynchronous backend REST communication |
| **Backend REST** | FastAPI + Python 3.11 + Uvicorn | Endpoints for CSV upload, product listing, human review approval, evaluation reports |
| **Agent Pipeline** | Custom Multi-Agent Python Framework | 8 specialized agents processing raw data into 252 delivery headers |
| **AI Hybrid Layer** | Deterministic Engine + Google Gemini SDK | Sub-millisecond offline rules with optional live generative AI calls |
| **Data Persistence** | SQLite + SQLAlchemy ORM | Storing product records, dataset batches, and evaluation quality reports |
