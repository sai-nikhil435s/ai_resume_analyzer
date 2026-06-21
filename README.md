# Resume Match — AI Resume Ranker

A full-stack GenAI web app that ranks one or more resumes against a job description using **hybrid scoring** — semantic embedding similarity, keyword overlap, and LLM recruiter judgement — combined into a single calibrated score with a full breakdown.

**Tech Stack:** Next.js · TypeScript · Tailwind CSS · FastAPI · LangChain · Groq (free LLM) · sentence-transformers (free local embeddings) · SQLite · Vercel · Render

**Design:** Dark instrument-panel UI, calibrated match gauges, animated leaderboard, and a side-by-side comparison table — built to feel like a real recruiting tool, not a demo.

## Key features
- Upload up to 8 resumes at once and rank them against one job description
- Hybrid score = 40% semantic similarity + 20% keyword overlap + 40% LLM judgement
- Matched / missing / bonus skill breakdown per candidate
- AI-rewritten resume bullet point suggestions
- Quick comparison table across all candidates
- Full analysis history stored in SQLite

---

## Project Structure

```
ai-resume-analyzer/
├── backend/                  ← FastAPI + Python
│   ├── main.py
│   ├── database.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── routers/
│   │   ├── analyze.py
│   │   └── history.py
│   └── services/
│       ├── pdf_parser.py
│       └── ai_analyzer.py
│
└── frontend/                 ← Next.js + TypeScript
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx          ← Main analyze page
    │   ├── globals.css
    │   └── history/
    │       └── page.tsx      ← History page
    ├── components/
    │   └── ResultCard.tsx
    ├── package.json
    └── .env.local.example
```

---

## Setup Instructions

### Step 1 — Get Free Groq API Key
1. Go to https://console.groq.com
2. Sign up (free) → Create API Key
3. Copy the key — you'll need it below

### Step 2 — Backend Setup (FastAPI)

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Open .env and paste your Groq API key

# Run the backend
uvicorn main:app --reload --port 8000
```

Backend runs at: http://localhost:8000
Test it: http://localhost:8000/docs (Swagger UI)

### Step 3 — Frontend Setup (Next.js)

```bash
cd frontend
npm install

# Create .env.local
cp .env.local.example .env.local
# .env.local already points to http://localhost:8000 for local dev

# Run the frontend
npm run dev
```

Frontend runs at: http://localhost:3000

---

## Deployment

### Backend → Render.com (Free)
1. Push backend/ folder to GitHub
2. Go to render.com → New Web Service → Connect GitHub
3. Build Command: `pip install -r requirements.txt`
4. Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add Environment Variable: `GROQ_API_KEY = your_key_here`
6. Deploy → Copy your Render URL (e.g. https://your-app.onrender.com)

### Frontend → Vercel (Free)
1. Push frontend/ folder to GitHub
2. Go to vercel.com → New Project → Import GitHub repo
3. Add Environment Variable: `NEXT_PUBLIC_API_URL = https://your-app.onrender.com`
4. Deploy → Done!

---

## Features
- PDF resume upload & text extraction
- AI match score (0-100) using Groq LLaMA 3.1 70B
- Skill gap analysis (matched vs missing skills)
- AI-powered resume bullet point improvements
- Analysis history stored in SQLite
- Clean responsive UI

Built by Nikhil | AIZenStudios
