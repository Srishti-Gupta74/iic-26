# Runs the FastAPI backend and Vite + React frontend together on Windows.

$Host.UI.RawUI.WindowTitle = "Antariksh Drishti - Dev Servers"

Write-Host "🚀 Starting dev servers..." -ForegroundColor Cyan

# Start Backend
Write-Host "🐍 Starting backend (FastAPI) on http://127.0.0.1:8000" -ForegroundColor Yellow
$BackendProcess = Start-Process python -ArgumentList "-m uvicorn iic_backend.main:app --app-dir src --reload --port 8000" -WorkingDirectory (Join-Path $PSScriptRoot "backend") -PassThru -NoNewWindow

# Start Frontend
Write-Host "⚡ Starting frontend (Vite + React) on http://localhost:5173" -ForegroundColor Green
$FrontendProcess = Start-Process npm -ArgumentList "run dev" -WorkingDirectory (Join-Path $PSScriptRoot "frontend") -PassThru -NoNewWindow

# Handle Cleanup on exit
try {
    # Keep the script running
    while ($true) {
        Start-Sleep -Seconds 1
    }
}
finally {
    Write-Host "`n🛑 Shutting down dev servers..." -ForegroundColor Red
    if ($BackendProcess -and -not $BackendProcess.HasExited) {
        Stop-Process -Id $BackendProcess.Id -Force -ErrorAction SilentlyContinue
    }
    if ($FrontendProcess -and -not $FrontendProcess.HasExited) {
        Stop-Process -Id $FrontendProcess.Id -Force -ErrorAction SilentlyContinue
    }
    Write-Host "Done." -ForegroundColor Cyan
}
