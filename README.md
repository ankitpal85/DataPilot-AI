<div align="center">

# 🤖 DataPilot AI — Enterprise Product Intelligence Engine
### *UniHack Automated 252-Column B2B Catalog Normalization & Enrichment Platform*

[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688.svg?style=flat&logo=FastAPI&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19.0-61DAFB.svg?style=flat&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.2+-646CFF.svg?style=flat&logo=vite&logoColor=white)](https://vite.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4.0-38B2AC.svg?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB.svg?style=flat&logo=python&logoColor=white)](https://www.python.org)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

</div>

## 📌 Overview

**DataPilot AI** is an AI-powered B2B e-commerce product catalog normalization and enrichment platform. It processes raw, unstructured, incomplete distributor datasets and autonomously generates standardized, audit-ready **252-column enterprise delivery catalogs**.

Equipped with an **8-Stage Autonomous Agent Pipeline**, a **Multi-Factor Confidence Engine**, and a **Human-in-the-Loop (HITL) Review Queue**, DataPilot AI automates hours of manual data cataloging with 95%+ precision.

---

## 🔥 Key Features

- **8-Stage Agentic Enrichment Pipeline**:
  1. 🆔 **Product Identity Agent**: Resolves canonical Manufacturer Names and Brands by stripping distributor noise.
  2. 🏷️ **Classification Agent**: Assigns standard UNSPSC codes and 3-level taxonomy (`Dept > Class > Fine`).
  3. 🔍 **Research & Evidence RAG Agent**: Fetches spec sheet evidence and references.
  4. ✍️ **Content & Features Agent**: Generates 7 distinct descriptions (Short, Long, Mobile, Invoice, Retail, Marketing) and 20 structured bullet features.
  5. 📐 **Normalization Agent**: Normalizes measurements, weights, and Units of Measure (UOM).
  6. ✅ **Validation Agent**: Enforces Prop 65, RoHS, ANSI/ISO compliance, and LOV constraints.
  7. ⚖️ **Confidence Scoring Agent**: Computes dynamic confidence scores using a multi-factor mathematical formula.
  8. 👥 **Human Review Agent**: Flags items under 85% confidence for one-click human verification.

- **50 Attribute Triplets (150 Columns)**: Automatically extracts and normalizes up to 50 `(Label, Value, UOM)` triplets per product.
- **Export 252-Column CSV**: Download target-formatted e-commerce feeds instantly.
- **Hybrid AI Engine**: Operates in fast offline rule-based mode, with optional live Google Gemini LLM enhancement.

---

## 🏗️ Architecture & Data Workflow

```mermaid
flowchart TD
    A[Raw Catalog CSV] --> B[FastAPI Gateway /api/upload]
    B --> C[8-Stage Agentic Enrichment Engine]
    
    subgraph Agentic Pipeline
        C --> C1[Product Identity Agent]
        C1 --> C2[Classification & UNSPSC Agent]
        C2 --> C3[Research RAG Agent]
        C3 --> C4[Content & 20 Features Agent]
        C4 --> C5[Normalization & UOM Agent]
        C5 --> C6[Validation & Compliance Agent]
        C6 --> C7[Multi-Factor Confidence Scoring]
    end
    
    C7 --> D{Confidence >= 85%?}
    D -- Yes --> E[Auto-Approved Catalog Record]
    D -- No --> F[Human-in-the-Loop Review Queue]
    
    F --> G[Manual Approval / Correction]
    G --> E
    E --> H[Target 252-Column CSV Export]
```

---

## 🧮 Multi-Factor Confidence Scoring Formula

DataPilot AI uses a deterministic multi-factor scoring formula to evaluate record quality:

$$\text{Confidence Score} = (0.25 \times E_q) + (0.20 \times M_m) + (0.20 \times R_c) + (0.20 \times F_c) + (0.15 \times L_c)$$

Where:
- $E_q$: **Evidence Quality** (Spec sheets & URL verification)
- $M_m$: **Master Data Match** (Known manufacturer/brand verification)
- $R_c$: **Rule Compliance** (LOV, Prop 65, RoHS checks)
- $F_c$: **Field Completeness** (Populated attribute triplets)
- $L_c$: **LLM Confidence** (AI model certainty score)

---

## 📂 Project Structure

```
DataPilot AI/
├── backend/
│   ├── main.py               # FastAPI Server & REST Endpoints
│   ├── enrichment_engine.py  # 8-Agent Pipeline, Taxonomy Maps & CSV Export
│   ├── database.py           # SQLite Persistent Database Setup
│   ├── schemas.py            # Pydantic Schemas & Confidence Math
│   ├── prompts.py            # System Prompts for AI Agents
│   ├── test_engine.py        # Automated Pytest / Unittest Suite
│   ├── datapilot.db          # SQLite Database
│   └── requirements.txt      # Python Dependencies
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI Components (Header, Modals, Badges)
│   │   ├── pages/            # Dashboard, Products, Review Queue, Metrics, Settings, Upload
│   │   ├── services/         # Axios API Client & TypeScript Interfaces
│   │   └── store/            # Zustand State Store
│   ├── package.json          # Node Dependencies & Scripts
│   ├── vite.config.ts        # Vite Dev Server & API Proxy Configuration
│   └── tsconfig.json         # TypeScript Config
├── .env.example              # Environment Configuration Example
├── .gitignore                # Git Exclusions
├── README.md                 # Complete Developer & Collaborator Guide
└── Unihack_ Sample Dataset - Input.csv # Sample B2B Input File
```

---

## 💻 Installation & Quickstart

### Prerequisites
- **Python**: `3.10+` (Python 3.12 or 3.14 recommended)
- **Node.js**: `v18+` or `v20+`
- **Git**

---

### Step 1: Clone Repository
```bash
git clone https://github.com/ankitpal85/DataPilot-AI.git
cd "DataPilot AI"
```

---

### Step 2: Backend Setup (FastAPI)

1. Create and activate a Python virtual environment:
   ```bash
   # Windows (PowerShell)
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1

   # Linux / macOS
   python3 -m venv .venv
   source .venv/bin/activate
   ```

2. Install Python dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```

3. Run unit tests to verify setup:
   ```bash
   python -m unittest backend/test_engine.py
   ```

4. Start FastAPI server:
   ```bash
   python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
   ```
   *Backend REST API running at `http://127.0.0.1:8000` (Docs at `http://127.0.0.1:8000/docs`).*

---

### Step 3: Frontend Setup (React + Vite)

Open a new terminal window:

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   *Frontend Application running at `http://localhost:5173` or `http://localhost:5174`.*

---

## 📡 API Reference Endpoint Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health status & SQLite DB connectivity |
| `GET` | `/api/stats` | Overall dataset statistics & enrichment rates |
| `GET` | `/api/products` | Paginated product list with search & review filters |
| `PUT` | `/api/products/{id}` | Approve / Edit product record in HITL queue |
| `POST` | `/api/upload` | Upload & process new raw CSV catalog |
| `GET` | `/api/export` | Download enriched dataset in target 252-column CSV |
| `GET` | `/api/evaluation-report` | Generate comprehensive accuracy & quality audit report |
| `GET/POST` | `/api/settings` | Retrieve or update Gemini API key & model settings |

---

## 🤝 Collaboration Workflow (Git Branching)

To collaborate cleanly with teammates:

1. **Pull latest changes**:
   ```bash
   git checkout main
   git pull origin main
   ```
2. **Create a new feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Commit & Push**:
   ```bash
   git add .
   git commit -m "Add feature description"
   git push origin feature/your-feature-name
   ```
4. Open a **Pull Request (PR)** on GitHub for code review.

---

## 📜 License

This project is released under the [MIT License](LICENSE). Built for the **UniHack Product Intelligence Challenge**.
