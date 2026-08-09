# iic-26

Frontend (**Vite** + **React** + **Tailwind v4**) and backend (**FastAPI**) monorepo.

## Layout

```
├── backend/   FastAPI app, /up health endpoint
│   └── src/iic_backend/main.py
├── frontend/  React + Tailwind v4 app (Vite-managed)
├── dev.sh     Runs both dev servers together (Linux/macOS/Git Bash)
└── dev.ps1    Runs both dev servers together (Windows PowerShell)
```

## Quick start

On Windows (PowerShell):
```powershell
.\dev.ps1            # starts backend (:8000) and frontend (:5173) together
```

On Linux/macOS/Git Bash:
```sh
./dev.sh            # starts backend (:8000) and frontend (:5173) together
```

Or run each individually:

```sh
# Backend
cd backend
python -m pip install fastapi "uvicorn[standard]"
python -m uvicorn iic_backend.main:app --app-dir src --reload --port 8000

# Frontend
cd frontend
npm install
npm run dev
```

## Health check

```sh
curl http://127.0.0.1:8000/up
# {"status":"ok"}   → HTTP 200
```