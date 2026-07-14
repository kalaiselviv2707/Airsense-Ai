# AQI Router - Live AQI, forecasts, and trend data
import random
from fastapi import APIRouter, Query
from app.data.mock_data import (
    CITIES, get_aqi_category, generate_hourly_trend, generate_forecast
)

router = APIRouter()

@router.get("/live")
def get_live_aqi(city: str = Query(default="Mumbai")):
    """Get current AQI for a city"""
    base_aqi = random.randint(45, 220)
    cat = get_aqi_category(base_aqi)
    return {
        "city": city,
        "aqi": base_aqi,
        "label": cat["label"],
        "color": cat["color"],
        "health_message": cat["health"],
        "pm25": round(base_aqi * 0.4, 1),
        "pm10": round(base_aqi * 0.6, 1),
        "no2": round(random.uniform(10, 80), 1),
        "o3": round(random.uniform(20, 100), 1),
        "co": round(random.uniform(0.5, 5.0), 2),
        "so2": round(random.uniform(5, 40), 1),
        "updated_at": "2026-01-15T10:30:00Z"
    }

@router.get("/forecast")
def get_forecast(city: str = Query(default="Mumbai")):
    """Get 24/48/72-hour AQI forecast"""
    base_aqi = random.randint(60, 180)
    return {
        "city": city,
        "forecast": generate_forecast(base_aqi)
    }

@router.get("/trend")
def get_trend(city: str = Query(default="Mumbai"), hours: int = Query(default=24)):
    """Get hourly AQI trend data"""
    base_aqi = random.randint(60, 160)
    return {
        "city": city,
        "hours": hours,
        "trend": generate_hourly_trend(base_aqi, hours)
    }

@router.get("/cities")
def get_all_cities_aqi():
    """Get AQI for all tracked cities"""
    result = []
    for city in CITIES:
        aqi_val = random.randint(30, 300)
        cat = get_aqi_category(aqi_val)
        result.append({
            **city,
            "aqi": aqi_val,
            "label": cat["label"],
            "color": cat["color"],
        })
    return {"cities": result}
