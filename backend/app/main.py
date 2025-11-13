"""Entry point for the In Another Life backend API."""

from fastapi import FastAPI

app = FastAPI(title="In Another Life API", version="0.1.0")


@app.get("/health", summary="Health check", tags=["system"])
def health_check() -> dict[str, str]:
    """Return a simple status payload for infrastructure smoke tests."""

    return {"status": "ok"}
