# 🚀 DataPilot AI - B2B Product Intelligence & Enrichment Engine

DataPilot AI is an automated B2B product intelligence platform designed to extract, normalize, classify, and enrich raw e-commerce catalog data into a target 252-column enterprise delivery format.

---

## 🛠️ Project Structure

```
DataPilot AI/
├── backend/                  # FastAPI Python Backend
│   ├── main.py               # API Endpoints
│   ├── enrichment_engine.py  # 8-Agent Pipeline & Rules Engine
│   ├── database.py           # SQLite Integration
│   ├── schemas.py            # Pydantic Schemas & Confidence Math
│   ├── prompts.py            # Agent System Prompts
│   └── requirements.txt      # Python Dependencies
├── frontend/                 # React + TypeScript + Vite Frontend
│   ├── src/                  # Components, Pages, Stores & Assets
│   ├── package.json          # Node Dependencies
│   └── vite.config.ts        # Vite Config & Proxy
├── .env.example              # Sample Environment Config
├── .gitignore                # Git Ignore Configuration
└── README.md                 # Setup & Collaboration Guide
```

---

## 💻 Local Setup Guide (For Collaborators)

### 1. Clone the Repository
```bash
git clone <YOUR-GITHUB-REPO-URL>
cd "DataPilot AI"
```

### 2. Setup Backend (Python FastAPI)
```bash
# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows (PowerShell):
.\.venv\Scripts\Activate.ps1
# Mac/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt

# Start Backend Server (runs on http://127.0.0.1:8000)
python -m uvicorn backend.main:app --port 8000 --reload
```

### 3. Setup Frontend (React + Vite)
Open a new terminal window:
```bash
cd frontend

# Install Node modules
npm install

# Start Frontend Dev Server (runs on http://localhost:5173 or 5174)
npm run dev
```

---

## 🤝 How to Collaborate using Git & GitHub

### Step 1: Push Code to GitHub
```bash
git init
git add .
git commit -m "Initial commit: DataPilot AI complete codebase"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/DataPilot-AI.git
git push -u origin main
```

### Step 2: Add Collaborator on GitHub
1. Go to your GitHub repository -> **Settings** -> **Collaborators**.
2. Click **Add People** and enter your friend's GitHub username or email.
3. Your friend accepts the invite to get write access.

### Step 3: Best Practice Collaboration Workflow (Branches)
Always work in feature branches to avoid overwriting each other's code:

```bash
# Create a new feature branch before starting work
git checkout -b feature/your-feature-name

# Make changes, then commit and push
git add .
git commit -m "Add new feature description"
git push origin feature/your-feature-name
```
Then open a **Pull Request (PR)** on GitHub to merge changes into `main`.

---

## 🔑 Environment Variables

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Add optional Gemini API Key if you want live generative AI enrichment:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```
