# Weather Router - Current weather conditions
import random
from fastapi import APIRouter, Query

router = APIRouter()

@router.get("/current")
def get_weather(city: str = Query(default="Mumbai")):
    """Get current weather data for a city"""
    return {
        "city": city,
        "temperature": round(random.uniform(18, 38), 1),
        "feels_like": round(random.uniform(16, 40), 1),
        "humidity": random.randint(30, 90),
        "wind_speed": round(random.uniform(2, 25), 1),
        "wind_direction": random.choice(["N", "NE", "E", "SE", "S", "SW", "W", "NW"]),
        "pressure": random.randint(1005, 1025),
        "visibility": round(random.uniform(2, 15), 1),
        "uv_index": random.randint(1, 11),
        "condition": random.choice(["Clear", "Partly Cloudy", "Cloudy", "Hazy", "Foggy"]),
        "icon": "☀️",
        "updated_at": "2026-01-15T10:30:00Z"
    }
