import re
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.config import CORS_ORIGINS
from app.schemas import (
    ProjectInput,
    QuestionsResponse,
    DocsInput,
    DocsResponse,
)
from app.ollama import call_ollama
from app.prompts import DISCOVERY_PROMPT, DOCUMENTATION_PROMPT

app = FastAPI(
    title="AI Requirements Engineer",
    description="Generate project requirements documentation using local LLMs via Ollama.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health():
    return {"status": "healthy"}


@app.post("/generate-questions", response_model=QuestionsResponse)
async def generate_questions(payload: ProjectInput):
    idea = f"{payload.project_name}: {payload.description}"
    prompt = DISCOVERY_PROMPT.format(idea=idea)

    try:
        raw = await call_ollama(prompt)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Ollama error: {str(e)}")

    # Parse numbered list lines like "1. Question text"
    lines = raw.strip().splitlines()
    questions = []
    for line in lines:
        line = line.strip()
        if not line:
            continue
        # Strip leading number + dot/paren
        cleaned = re.sub(r"^\d+[\.\)]\s*", "", line)
        if cleaned:
            questions.append(cleaned)

    if not questions:
        raise HTTPException(
            status_code=500,
            detail="Model did not return any questions. Try again.",
        )

    return QuestionsResponse(questions=questions)


@app.post("/generate-docs", response_model=DocsResponse)
async def generate_docs(payload: DocsInput):
    answers_text = "\n".join(
        f"Q: {item.question}\nA: {item.answer}" for item in payload.answers
    )
    prompt = DOCUMENTATION_PROMPT.format(
        idea=payload.idea,
        answers=answers_text,
    )

    try:
        markdown = await call_ollama(prompt)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Ollama error: {str(e)}")

    if not markdown:
        raise HTTPException(
            status_code=500,
            detail="Model returned empty documentation. Try again.",
        )

    return DocsResponse(markdown=markdown)
