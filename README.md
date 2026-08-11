Antariksh Drishti: Satellite AQI
Team Interstellar | International Innovation Challenge 3.0 (Open Innovation) | Manipal University Jaipur[cite: 14]

Antariksh Drishti is a machine learning platform designed to calibrate raw satellite column data into highly accurate surface-level Air Quality Index (AQI) readings[cite: 14]. By creating a "Virtual Sensor Network," this project provides nationwide AQI coverage at a fraction of the cost of traditional hardware[cite: 14].

Table of Contents
Overview

Key Features

Technology Stack

System Architecture

Repository Structure

Getting Started

Impact & Viability

Overview
The Problem
India faces a severe blindspot in air quality monitoring. Out of 700+ districts, there are only ~460 ground monitoring stations, leaving rural areas with nearly 0% coverage[cite: 14]. Physical monitoring stations carry an insurmountable cost barrier of ₹15-20L per station[cite: 14]. Furthermore, satellite data provides "column" readings (from space to ground) which are unusable for human health metrics without complex physics calibration, and key carcinogens like HCHO (Formaldehyde) remain completely unmonitored at ground level[cite: 14].

The Solution
We developed a pipeline that calibrates satellite observations to ground-level measurements using advanced ML algorithms. This reduces the cost of nationwide monitoring to less than $15/month for cloud hosting[cite: 14].

Key Features
Virtual Sensor Network: Generates surface AQI estimates at a granular 5km x 5km spatial resolution[cite: 14].

Chemical Fingerprinting: Analyzes the HCHO/NO2 ratio to differentiate between VOC-limited and NOx-limited smog formations[cite: 14].

Fire Attribution: Utilizes thermal anomaly detection to distinguish agricultural crop burning from industrial emissions[cite: 14].

Boundary Layer Integration: Applies ERA5 Planetary Boundary Layer Height (PBLH) data to physically constrain the conversion of satellite column data to surface-level concentrations[cite: 14].

Technology Stack
Frontend

React & Next.js Dashboard[cite: 14]

Tailwind v4[cite: 13]

Vite[cite: 13]

Mapbox (for spatial mapping)[cite: 14]

Backend & API

Python & FastAPI[cite: 13, 14]

Uvicorn (ASGI server)[cite: 13]

Machine Learning & Data

PyTorch (Spatial-Temporal GNN)[cite: 14]

scikit-learn (Preprocessing pipelines)[cite: 14]

MLflow & Hugging Face (Model Registry)[cite: 14]

PostgreSQL + PostGIS (Feature Store)[cite: 14]

Data Sources

Sentinel-5P (HCHO, NO2, SO2, CO columns)[cite: 14]

INSAT-3D / MERRA-2 (AOD, PBLH, meteorology)[cite: 14]

CPCB (Ground truth data for validation)[cite: 14]

System Architecture
The pipeline follows a robust, four-tier architecture[cite: 14]:

Ingestion: Apache Airflow / Google Earth Engine fetches raw satellite data[cite: 14].

Preprocessing: scikit-learn regrids data into 5km x 5km spatial blocks and stores features in PostgreSQL/PostGIS[cite: 14].

Model & Serving: A PyTorch Spatial-Temporal GNN processes the data using a PBLH-aware loss function, served asynchronously via FastAPI[cite: 14].

Application: The Next.js dashboard visualizes the data via PM2.5 heatmaps and forecasts, while an Alert Service triggers webhooks based on thresholds[cite: 14].

Repository Structure
The project is structured as a monorepo containing both the frontend client and the backend API[cite: 13].

Plaintext
iic-26/
├── backend/               # FastAPI application
│   ├── src/iic_backend/   # Core API, ML inference, and data ingestion logic
│   └── tests/             # Backend test suite
├── frontend/              # React + Tailwind v4 application (Vite-managed)
│   ├── src/app/           # Next.js/React application routes
│   └── src/components/    # Reusable UI and map components
├── dev.sh                 # Startup script for Linux/macOS/Git Bash
└── dev.ps1                # Startup script for Windows PowerShell
[Source: 13]

Getting Started
Prerequisites
Node.js (v18 or higher)

Python (3.11+)

Quick Start (Recommended)
You can launch both the frontend and backend servers concurrently using the provided development scripts[cite: 13].

Windows (PowerShell):

PowerShell
.\dev.ps1
Linux / macOS / Git Bash:

Bash
./dev.sh
Manual Installation
If you prefer to start the services individually, follow these steps[cite: 13]:

1. Start the Backend

Bash
cd backend
python -m pip install fastapi "uvicorn[standard]"
python -m uvicorn iic_backend.main:app --app-dir src --reload --port 8000
Health Check: Verify the backend is running by executing curl [http://127.0.0.1:8000/up](http://127.0.0.1:8000/up). It should return {"status":"ok"}[cite: 13].

2. Start the Frontend

Bash
cd frontend
npm install
npm run dev
The frontend will be available at http://localhost:5173[cite: 13].

Impact & Viability
Antariksh Drishti offers a completely open-access data pipeline with zero licensing barriers[cite: 14]. By utilizing a serverless architecture and pre-compiled models, inference takes less than 200ms[cite: 14].

This solution empowers state pollution control boards to monitor 600+ previously unmonitored districts in real-time, providing critical data for urban planners and triggering automated municipal health alerts[cite: 14].
