# Mock data store for AirSense AI
import random
from datetime import datetime, timedelta

CITIES = [
    {"id": 1, "name": "Mumbai", "lat": 19.0760, "lon": 72.8777},
    {"id": 2, "name": "Delhi", "lat": 28.6139, "lon": 77.2090},
    {"id": 3, "name": "Bangalore", "lat": 12.9716, "lon": 77.5946},
    {"id": 4, "name": "Chennai", "lat": 13.0827, "lon": 80.2707},
    {"id": 5, "name": "Hyderabad", "lat": 17.3850, "lon": 78.4867},
    {"id": 6, "name": "Pune", "lat": 18.5204, "lon": 73.8567},
]

AQI_CATEGORIES = {
    (0, 50): {"label": "Good", "color": "#00e400", "health": "Air quality is satisfactory."},
    (51, 100): {"label": "Moderate", "color": "#ffff00", "health": "Acceptable air quality."},
    (101, 150): {"label": "Unhealthy for Sensitive Groups", "color": "#ff7e00", "health": "Sensitive groups may experience effects."},
    (151, 200): {"label": "Unhealthy", "color": "#ff0000", "health": "Everyone may experience health effects."},
    (201, 300): {"label": "Very Unhealthy", "color": "#8f3f97", "health": "Health alert: serious effects possible."},
    (301, 500): {"label": "Hazardous", "color": "#7e0023", "health": "Emergency conditions. Everyone affected."},
}

def get_aqi_category(aqi: int) -> dict:
    for (low, high), info in AQI_CATEGORIES.items():
        if low <= aqi <= high:
            return {"aqi": aqi, **info}
    return {"aqi": aqi, "label": "Hazardous", "color": "#7e0023", "health": "Hazardous conditions."}

def generate_hourly_trend(base_aqi: int, hours: int = 24) -> list:
    trend = []
    now = datetime.now()
    for i in range(hours):
        ts = now - timedelta(hours=hours - i)
        variation = random.randint(-20, 20)
        aqi_val = max(10, min(400, base_aqi + variation))
        trend.append({
            "time": ts.strftime("%H:%M"),
            "aqi": aqi_val,
            "pm25": round(aqi_val * 0.4 + random.uniform(-5, 5), 1),
            "pm10": round(aqi_val * 0.6 + random.uniform(-5, 5), 1),
        })
    return trend

def generate_forecast(base_aqi: int) -> list:
    forecasts = []
    labels = ["24h", "48h", "72h"]
    for i, label in enumerate(labels):
        variation = random.randint(-30, 30) * (i + 1)
        predicted = max(10, min(400, base_aqi + variation))
        cat = get_aqi_category(predicted)
        forecasts.append({
            "period": label,
            "aqi": predicted,
            "label": cat["label"],
            "color": cat["color"],
            "confidence": round(random.uniform(0.75, 0.95), 2),
        })
    return forecasts
