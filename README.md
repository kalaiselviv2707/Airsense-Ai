# AirSense AI 🌬️
### AI-Powered Air Quality Prediction for Smart Cities — SmartAIthon 2026

---

## 🚀 Quick Start

### Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
API docs available at: http://localhost:8000/docs

### Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
App runs at: http://localhost:3000

---

## 📁 Project Structure

```
Airsense Ai/
├── backend/
│   ├── main.py                    # FastAPI app entry point
│   ├── requirements.txt
│   └── app/
│       ├── routers/
│       │   ├── aqi.py             # Live AQI, forecast, trend
│       │   ├── weather.py         # Weather data
│       │   ├── health.py          # Health advisories
│       │   ├── admin.py           # Admin analytics
│       │   └── map_data.py        # Map markers & zones
│       └── data/
│           └── mock_data.py       # Mock data & helpers
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── AqiGauge.jsx       # SVG gauge meter
    │   │   ├── StatCard.jsx
    │   │   ├── CitySelector.jsx
    │   │   └── Loader.jsx
    │   ├── pages/
    │   │   ├── Landing.jsx        # Hero + Features + About
    │   │   ├── Dashboard.jsx      # Live AQI + Charts
    │   │   ├── CityMap.jsx        # Leaflet interactive map
    │   │   ├── HealthAdvisory.jsx # Health recommendations
    │   │   └── AdminDashboard.jsx # Admin analytics
    │   ├── services/
    │   │   └── api.js             # Axios API service
    │   ├── hooks/
    │   │   └── useFetch.js        # Data fetching hook
    │   └── App.jsx
    └── vite.config.js
```

---

## 🌟 Features

| Feature | Description |
|---|---|
| 🔴 Live AQI | Real-time AQI with gauge meter and pollutant breakdown |
| 🤖 AI Forecast | 24/48/72-hour AQI predictions with confidence scores |
| 🗺️ City Map | Leaflet map with color-coded pollution zones |
| 💊 Health Advisory | Personalized recommendations for sensitive groups |
| 🛡️ Admin Dashboard | Heatmaps, high-risk zones, AI interventions |
| 📊 Analytics | Traffic vs pollution correlation charts |

## 🛠️ Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS v4, Framer Motion, Chart.js, Leaflet  
**Backend:** FastAPI, Uvicorn, Pydantic  
**Design:** Glassmorphism, Dark theme, Blue/Green accents
