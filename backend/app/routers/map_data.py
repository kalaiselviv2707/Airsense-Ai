# Map Data Router - City markers and pollution zones for Leaflet map
import random
from fastapi import APIRouter
from app.data.mock_data import CITIES, get_aqi_category

router = APIRouter()

@router.get("/markers")
def get_map_markers():
    """Get all city markers with AQI data for the map"""
    markers = []
    for city in CITIES:
        aqi_val = random.randint(30, 300)
        cat = get_aqi_category(aqi_val)
        markers.append({
            **city,
            "aqi": aqi_val,
            "label": cat["label"],
            "color": cat["color"],
            "health": cat["health"],
            "pm25": round(aqi_val * 0.4, 1),
            "pm10": round(aqi_val * 0.6, 1),
            "wind_speed": round(random.uniform(5, 20), 1),
            "humidity": random.randint(40, 85),
        })
    return {"markers": markers}

@router.get("/zones")
def get_pollution_zones():
    """Get color-coded pollution zones as GeoJSON-like polygons"""
    zones = []
    for city in CITIES:
        aqi_val = random.randint(50, 280)
        cat = get_aqi_category(aqi_val)
        radius = 0.08 + (aqi_val / 500) * 0.12
        zones.append({
            "city": city["name"],
            "center": [city["lat"], city["lon"]],
            "radius_km": round(radius * 111, 1),
            "aqi": aqi_val,
            "color": cat["color"],
            "label": cat["label"],
            "opacity": 0.3 + (aqi_val / 500) * 0.3,
        })
    return {"zones": zones}
