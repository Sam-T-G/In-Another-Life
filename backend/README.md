# In Another Life Backend

This FastAPI application acts as the orchestration layer for the simulation. It will
expose REST and streaming endpoints that coordinate gameplay, AI agents, and data
persistence.

## Getting started

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -e .
uvicorn app.main:app --reload
```

Once the server is running, visit `http://localhost:8000/health` to confirm it is
healthy.
