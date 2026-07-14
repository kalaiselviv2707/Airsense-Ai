# AirSense AI - FastAPI Backend Entry Point
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import aqi, weather, health, admin, map_data

app = FastAPI(
    title="AirSense AI API",
    description="AQI Prediction & Smart City Air Quality Monitoring",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(aqi.router, prefix="/api/aqi", tags=["AQI"])
app.include_router(weather.router, prefix="/api/weather", tags=["Weather"])
app.include_router(health.router, prefix="/api/health", tags=["Health"])
app.include_router(admin.router, prefix="/api/admin", tags=["Admin"])
app.include_router(map_data.router, prefix="/api/map", tags=["Map"])

@app.get("/")
def root():
    return {"message": "AirSense AI API is running", "version": "1.0.0"}
