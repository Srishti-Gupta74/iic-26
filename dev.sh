#!/usr/bin/env bash
# Run the backend and frontend dev servers together.
# Ctrl-C (SIGINT) stops both cleanly.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Collect PIDs of child processes so we can stop them on exit.
PIDS=()

cleanup() {
  echo ""
  echo "Shutting down backend and frontend..."
  for pid in "${PIDS[@]:-}"; do
    kill "$pid" 2>/dev/null || true
  done
  wait 2>/dev/null || true
  echo "Done."
  exit 0
}

trap cleanup SIGINT SIGTERM

echo "Starting backend  (FastAPI)  → http://127.0.0.1:8000"
( cd "$ROOT/backend" && exec uvicorn iic_backend.main:app --app-dir src --reload --port 8000 ) &
PIDS+=("$!")

echo "Starting frontend (Vite + React) → http://localhost:5173"
( cd "$ROOT/frontend" && exec npm run dev ) &
PIDS+=("$!")

wait