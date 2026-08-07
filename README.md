# iic-26

Frontend (**Next.js** + **Bun**) and backend (**FastAPI** + **uv**) monorepo.

## Layout

```
├── backend/   FastAPI app (uv-managed), /up health endpoint
│   └── src/iic_backend/main.py
├── frontend/  Next.js app (Bun-managed)
└── dev.sh     Runs both dev servers together
```

## Quick start

```sh
./dev.sh            # start backend (:8000) + frontend (:3000); Ctrl-C stops both
```

Or run each individually:

```sh
# Backend
cd backend && uv run uvicorn iic_backend.main:app --reload --port 8000

# Frontend
cd frontend && bun run dev
```

## Health check

```sh
curl http://127.0.0.1:8000/up
# {"status":"ok"}   → HTTP 200
```