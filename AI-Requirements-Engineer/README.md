# AI Requirements Engineer

> Turn software ideas into complete professional project documentation using local AI.

A full-stack portfolio project demonstrating **React + TypeScript**, **FastAPI**, and **local LLM integration** via **Ollama**.

---

## Architecture

```
React + Vite (TypeScript + Tailwind)
         │ Axios
         ▼
FastAPI (Python)
  /health
  /generate-questions
  /generate-docs
         │ HTTP
         ▼
Ollama (gemma3:1b)
```

---

## Project Structure

```
AI-Requirements-Engineer/
├── backend/
│   ├── app/
│   │   ├── main.py        ← FastAPI app & endpoints
│   │   ├── ollama.py      ← Async Ollama HTTP client
│   │   ├── prompts.py     ← LLM prompt templates
│   │   ├── schemas.py     ← Pydantic models
│   │   └── config.py      ← Environment config
│   ├── requirements.txt
│   └── run.py             ← Entry point
│
└── frontend/
    ├── src/
    │   ├── components/    ← Navbar, Footer, Hero, Forms, Cards...
    │   ├── pages/         ← Home, Project, Discovery, Results
    │   ├── services/      ← api.ts (Axios client)
    │   └── types/         ← TypeScript interfaces
    ├── tailwind.config.js
    └── vite.config.ts
```

---

## Prerequisites

- **Python 3.10+**
- **Node.js 18+**
- **Ollama** — [Install from ollama.com](https://ollama.com)

---

## Setup & Run

### 1. Pull the LLM model

```bash
ollama pull gemma3:1b
```

### 2. Start the backend

```bash
cd backend
pip install -r requirements.txt
python run.py
```

Backend runs at `http://localhost:8000`

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

### 4. Open the app

Navigate to `http://localhost:5173` in your browser.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check |
| `POST` | `/generate-questions` | Generate 8–12 discovery questions |
| `POST` | `/generate-docs` | Generate full markdown documentation |

---

## Environment Variables (optional)

Create `backend/.env` to override defaults:

```env
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=gemma3:1b
```

---

## Features

- 🧠 **AI Discovery** — Tailored questions for your project idea
- 📄 **Full Documentation** — BRD, SRS, User Stories, DB Schema, REST API, Architecture, Roadmap
- 💾 **LocalStorage** — State persists across page refreshes
- 📋 **Copy & Download** — Copy sections or download the full `.md` file
- 🎨 **Dark UI** — Slate-950 dark theme with blue accents and animations
- 📱 **Responsive** — Works on desktop and mobile
- 🔒 **100% Local** — No API keys, no cloud, your data stays on your machine

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS v3 |
| Routing | React Router v6 |
| HTTP | Axios |
| Markdown | react-markdown + remark-gfm |
| Icons | lucide-react |
| Toasts | react-hot-toast |
| Backend | FastAPI, uvicorn, httpx |
| LLM | Ollama (gemma3:1b) |
