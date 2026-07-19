import httpx
from app.config import OLLAMA_BASE_URL, OLLAMA_MODEL


async def call_ollama(prompt: str) -> str:
    """
    Send a prompt to Ollama and return the full response text.
    Uses the non-streaming generate endpoint for simplicity.
    """
    url = f"{OLLAMA_BASE_URL}/api/generate"
    payload = {
        "model": OLLAMA_MODEL,
        "prompt": prompt,
        "stream": False,
    }

    async with httpx.AsyncClient(timeout=300.0) as client:
        response = await client.post(url, json=payload)
        response.raise_for_status()
        data = response.json()
        return data.get("response", "").strip()
