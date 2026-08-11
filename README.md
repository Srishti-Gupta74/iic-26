# Antariksh Drishti: Satellite-Powered AQI Monitoring

![Python](https://img.shields.io/badge/Python-3.9+-3776ab?logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-0.95+-009688?logo=fastapi&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-2.0+-EE4C2C?logo=pytorch&logoColor=white)

**Team Interstellar** | International Innovation Challenge 3.0 (Open Innovation) | Manipal University Jaipur

## Overview

Antariksh Drishti is a machine learning platform designed to calibrate raw satellite column data into highly accurate surface-level Air Quality Index (AQI) readings. By creating a "Virtual Sensor Network," this project provides nationwide AQI coverage at a fraction of the cost of traditional hardware sensors.

### The Problem

India faces a severe blindspot in air quality monitoring:

- Only ~460 ground monitoring stations across 700+ districts
- Rural areas have nearly 0% coverage
- Physical monitoring stations cost ₹15-20L per station
- Satellite data provides "column" readings (space to ground) which require complex physics calibration
- Critical pollutants like HCHO (Formaldehyde) remain completely unmonitored at ground level

### The Solution

We developed a pipeline that calibrates satellite observations to ground-level measurements using advanced ML algorithms. This reduces the cost of nationwide monitoring to less than $15/month for cloud hosting.

## Key Features

- **Virtual Sensor Network** - Generates surface AQI estimates at granular 5km × 5km spatial resolution
- **Chemical Fingerprinting** - Analyzes the HCHO/NO₂ ratio to differentiate between VOC-limited and NOₓ-limited smog formations
- **Fire Attribution** - Utilizes thermal anomaly detection to distinguish agricultural crop burning from industrial emissions
- **Boundary Layer Integration** - Applies ERA5 Planetary Boundary Layer Height (PBLH) data to physically constrain satellite column to surface conversions

## Technology Stack

### Frontend
- React & Next.js Dashboard
- Tailwind CSS v4
- Vite
- Mapbox (for spatial mapping)

### Backend & API
- Python & FastAPI
- Uvicorn (ASGI server)

### Machine Learning & Data
- PyTorch (Spatial-Temporal GNN)
- scikit-learn (Preprocessing pipelines)
- MLflow & Hugging Face (Model Registry)
- PostgreSQL + PostGIS (Feature Store)

### Data Sources
- Sentinel-5P (HCHO, NO2, SO2, CO columns)
- INSAT-3D / MERRA-2 (AOD, PBLH, meteorology)
- CPCB (Ground truth data for validation)

## System Architecture

The pipeline follows a robust, four-tier architecture:

1. **Ingestion** - Apache Airflow / Google Earth Engine fetches raw satellite data
2. **Preprocessing** - scikit-learn regrids data into 5km × 5km spatial blocks and stores features in PostgreSQL/PostGIS
3. **Model & Serving** - PyTorch Spatial-Temporal GNN processes data using PBLH-aware loss function, served asynchronously via FastAPI
4. **Application** - Next.js dashboard visualizes PM2.5 heatmaps and forecasts, Alert Service triggers webhooks based on thresholds

## Repository Structure

The project is structured as a monorepo containing both the frontend client and the backend API:

```
iic-26/
├── backend/               # FastAPI application
│   ├── src/iic_backend/   # Core API, ML inference, and data ingestion logic
│   └── tests/             # Backend test suite
├── frontend/              # React + Tailwind v4 application (Vite-managed)
│   ├── src/app/           # Next.js/React application routes
│   └── src/components/    # Reusable UI and map components
├── dev.sh                 # Startup script for Linux/macOS/Git Bash
└── dev.ps1                # Startup script for Windows PowerShell
```

## Getting Started

### Prerequisites

- Python 3.9+
- Node.js 16+ and npm/yarn
- PostgreSQL 12+ with PostGIS extension
- Docker & Docker Compose (optional)
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/team-interstellar/iic-26.git
cd iic-26
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Start the development environment:

**On Linux/macOS/Git Bash:**
```bash
./dev.sh
```

**On Windows PowerShell:**
```powershell
.\dev.ps1
```

This will install dependencies, set up the database, start the FastAPI backend on http://localhost:8000, and the Next.js frontend on http://localhost:3000.

### Manual Setup

#### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn src.iic_backend.main:app --reload
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Docker Deployment

```bash
docker-compose up --build
```

Access the application at:
- Frontend: http://localhost:3000
- API Documentation: http://localhost:8000/docs

## Usage

### API Endpoints

- `GET /api/aqi` - Retrieve current AQI data
- `GET /api/aqi/forecast` - Get 72-hour AQI forecast
- `GET /api/aqi/historical` - Access historical AQI data
- `POST /api/alerts` - Set up alert webhooks

See the full API documentation at http://localhost:8000/docs

### Dashboard

The Next.js dashboard provides:

- Real-time PM2.5 heatmaps across India
- Interactive region selection and filtering
- 72-hour pollution forecasts
- Historical trend analysis
- Alert configuration

## Impact & Viability

### Environmental Impact
- Nationwide monitoring across 700+ districts
- Cost reduction from ₹15-20L per station to <$15/month
- Open API access for researchers, NGOs, and government
- Data-driven policy support for emission reduction

### Business Viability
- Premium API subscriptions
- White-label dashboard solutions
- Government contracts and partnerships
- Minimal marginal cost for scaling

### Scientific Contribution
- First nationwide virtual sensor network for India's air quality
- Physics-constrained ML with PBLH integration
- Chemical fingerprinting for pollution source attribution
- Open datasets for climate research

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

### Running Tests

```bash
# Backend tests
cd backend && pytest

# Frontend tests
cd frontend && npm test
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

- **Team Email** - team.interstellar@example.com
- **GitHub Issues** - Report bugs or suggest features
- **Organization** - Manipal University Jaipur

## Acknowledgments

- Sentinel-5P Team for satellite data access
- CPCB for ground truth validation data
- Manipal University Jaipur for support and resources
- Team Interstellar for dedication to the project
