"""IIC Backend — FastAPI application for Antariksh Drishti AQI & HCHO analysis."""

import json
from pathlib import Path

import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# ── data directory (static JSON produced by the pipeline) ──
DATA_DIR = Path(__file__).resolve().parent / "data"

app = FastAPI(
    title="Antariksh Drishti API",
    description="Satellite-derived Surface AQI & HCHO Hotspot Detection over India",
    version="0.1.0",
)

# ── CORS: allow Next.js frontend ──
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── helpers ──
def _load_json(filename: str) -> dict | list:
    """Load a JSON file from the data directory."""
    path = DATA_DIR / filename
    if not path.exists():
        raise HTTPException(status_code=404, detail=f"Data file not found: {filename}")
    with open(path) as f:
        return json.load(f)


# ── health ──
@app.get("/up")
def health_check() -> dict[str, str]:
    """Health check endpoint."""
    return {"status": "ok"}


# ── AQI endpoints ──
@app.get("/api/aqi/frames")
def aqi_frames():
    """AQI prediction frames — RF-model surface AQI over India grid."""
    return _load_json("aqi_frames.json")


@app.get("/api/aqi/gas-grids")
def gas_grids():
    """Seasonal-mean trace-gas column grids (NO₂, SO₂, CO, O₃, HCHO, AOD)."""
    return _load_json("gas_grids.json")


# ── HCHO endpoints ──
@app.get("/api/hcho/grid")
def hcho_grid():
    """HCHO tropospheric column field."""
    return _load_json("hcho_grid.json")


@app.get("/api/hcho/hotspots")
def hotspots():
    """Attributed HCHO hotspot clusters (PHV + Gi* + connected-component)."""
    return _load_json("hotspots.json")


# ── Fires ──
@app.get("/api/fires")
def fires():
    """VIIRS / MODIS active fire events with FRP."""
    return _load_json("fires.json")


# ── Transport ──
@app.get("/api/transport/trajectory")
def trajectory():
    """ERA5 48-hour back-trajectory path (Delhi receptor)."""
    return _load_json("trajectory.json")


# ── Geo ──
@app.get("/api/geo/india")
def india_geojson():
    """India boundary GeoJSON polygon."""
    return _load_json("india.geojson")


# ── Summary stats ──
@app.get("/api/stats/summary")
def summary_stats():
    """Project summary statistics for the landing page."""
    return {
        "cpcb_stations_validated": 161,
        "station_days": 4382,
        "pollutants_tracked": 6,
        "grid_cells": 4329,
        "annual_deaths_million": 1.7,
        "ncap_target_percent": 40,
        "monitor_gap_km": 100,
        "data_period": "Oct–Dec 2025",
        "fire_linked_hotspots": 91,
        "dominant_pollutant": "PM2.5",
        "highest_aqi_region": "Delhi NCR",
        "strongest_hcho_hotspot": "Western UP",
    }


# ── Model metrics ──
@app.get("/api/model/metrics")
def model_metrics():
    """Model validation metrics — random-CV and spatial-CV R² per pollutant."""
    return {
        "model_type": "Random Forest (per-pollutant)",
        "alternative_model": "CNN-LSTM (validated, not deployed)",
        "validation": {
            "random_cv": {
                "PM2.5": {"r2": 0.53, "rmse": 60.0},
                "PM10": {"r2": 0.58, "rmse": 92.0},
                "NO2": {"r2": 0.71, "rmse": None},
                "O3": {"r2": 0.66, "rmse": None},
                "SO2": {"r2": 0.46, "rmse": None},
                "CO": {"r2": 0.69, "rmse": None},
            },
            "spatial_cv": {
                "PM2.5": {"r2": 0.03},
                "PM10": {"r2": 0.02},
                "NO2": {"r2": -0.15},
                "O3": {"r2": 0.05},
                "SO2": {"r2": -0.96},
                "CO": {"r2": 0.19},
            },
        },
        "data_sources": [
            "INSAT-3D AOD (MOSDAC)",
            "Sentinel-5P TROPOMI",
            "CPCB CAAQMS",
            "ERA5 Reanalysis",
            "MODIS / VIIRS Fire",
            "ESA WorldCover",
        ],
    }


# ── Pollutant info ──
@app.get("/api/pollutants")
def pollutant_info():
    """Pollutant descriptions and AQI influence weights."""
    return [
        {"key": "PM2.5", "source": "Combustion · vehicles · secondary aerosol", "health": "Penetrates deep into lungs & bloodstream", "influence": 96},
        {"key": "PM10", "source": "Dust · construction · road resuspension", "health": "Aggravates respiratory disease", "influence": 84},
        {"key": "NO₂", "source": "Traffic · power generation", "health": "Inflames airways; forms ozone & PM", "influence": 78},
        {"key": "SO₂", "source": "Coal combustion · smelting", "health": "Triggers asthma; acid aerosols", "influence": 52},
        {"key": "CO", "source": "Incomplete combustion · fires", "health": "Reduces blood oxygen capacity", "influence": 48},
        {"key": "O₃", "source": "Photochemical (NOₓ + VOCs + sun)", "health": "Damages lung tissue at ground level", "influence": 66},
    ]


# ── AQI city data ──
@app.get("/api/aqi/cities")
def aqi_cities():
    """Current AQI values for major Indian cities."""
    return [
        {"city": "Delhi", "aqi": 376, "pm25": 245, "status": "Severe", "lat": 28.6139, "lng": 77.209},
        {"city": "Lucknow", "aqi": 289, "pm25": 198, "status": "Very Poor", "lat": 26.8467, "lng": 80.9462},
        {"city": "Patna", "aqi": 267, "pm25": 185, "status": "Very Poor", "lat": 25.5941, "lng": 85.1376},
        {"city": "Kolkata", "aqi": 178, "pm25": 112, "status": "Moderate", "lat": 22.5726, "lng": 88.3639},
        {"city": "Mumbai", "aqi": 156, "pm25": 89, "status": "Moderate", "lat": 19.076, "lng": 72.8777},
        {"city": "Jaipur", "aqi": 134, "pm25": 78, "status": "Moderate", "lat": 26.9124, "lng": 75.7873},
        {"city": "Ahmedabad", "aqi": 112, "pm25": 68, "status": "Moderate", "lat": 23.0225, "lng": 72.5714},
        {"city": "Hyderabad", "aqi": 95, "pm25": 52, "status": "Satisfactory", "lat": 17.385, "lng": 78.4867},
        {"city": "Bengaluru", "aqi": 89, "pm25": 45, "status": "Satisfactory", "lat": 12.9716, "lng": 77.5946},
        {"city": "Pune", "aqi": 85, "pm25": 42, "status": "Satisfactory", "lat": 18.5204, "lng": 73.8567},
        {"city": "Chennai", "aqi": 76, "pm25": 38, "status": "Satisfactory", "lat": 13.0827, "lng": 80.2707},
        {"city": "Varanasi", "aqi": 234, "pm25": 156, "status": "Poor", "lat": 25.3176, "lng": 82.9739},
    ]


# ── Source attribution ──
@app.get("/api/hcho/sources")
def hcho_sources():
    """HCHO source region attribution data."""
    return {
        "Indo-Gangetic Plain": {
            "hcho_level": "High",
            "contribution": 65,
            "sources": ["Agricultural Burning (45%)", "Industrial Emissions (30%)", "Vehicular Pollution (25%)"],
        },
        "North-East India": {
            "hcho_level": "Moderate",
            "contribution": 15,
            "sources": ["Biomass Burning (50%)", "Forest Fires (35%)", "Urban Emissions (15%)"],
        },
        "Central India": {
            "hcho_level": "Moderate",
            "contribution": 10,
            "sources": ["Forest Fires (40%)", "Industrial Activities (35%)", "Agricultural Burning (25%)"],
        },
        "Southern India": {
            "hcho_level": "Low",
            "contribution": 10,
            "sources": ["Urban Emissions (50%)", "Industrial Zones (30%)", "Biomass Burning (20%)"],
        },
    }


# ── Fire-HCHO correlation data ──
@app.get("/api/fires/correlation")
def fire_hcho_correlation():
    """Monthly fire count vs HCHO level correlation data."""
    return [
        {"month": "Oct", "fire_count": 456, "hcho_level": 5.8},
        {"month": "Nov", "fire_count": 523, "hcho_level": 6.2},
        {"month": "Dec", "fire_count": 298, "hcho_level": 4.5},
        {"month": "Jan", "fire_count": 134, "hcho_level": 3.2},
        {"month": "Feb", "fire_count": 89, "hcho_level": 2.8},
        {"month": "Mar", "fire_count": 145, "hcho_level": 3.5},
        {"month": "Apr", "fire_count": 267, "hcho_level": 4.8},
        {"month": "May", "fire_count": 345, "hcho_level": 5.4},
    ]


def main() -> None:
    """Run the backend with uvicorn for local development."""
    uvicorn.run("iic_backend.main:app", host="127.0.0.1", port=8000, reload=True)
