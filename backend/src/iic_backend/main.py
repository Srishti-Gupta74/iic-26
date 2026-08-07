"""IIC backend — FastAPI application."""

import uvicorn
from fastapi import FastAPI

app = FastAPI(title="IIC Backend", version="0.1.0")


@app.get("/up")
def health_check() -> dict[str, str]:
    """Health check endpoint. Returns HTTP 200 with a status of ok."""
    return {"status": "ok"}


def main() -> None:
    """Run the backend with uvicorn for local development."""
    uvicorn.run("iic_backend.main:app", host="127.0.0.1", port=8000, reload=True)
