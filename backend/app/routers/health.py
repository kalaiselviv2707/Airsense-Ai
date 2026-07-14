# Health Advisory Router - Personalized health recommendations
from fastapi import APIRouter, Query
from app.data.mock_data import get_aqi_category
import random

router = APIRouter()

RECOMMENDATIONS = {
    "Good": {
        "general": "Air quality is good. Enjoy outdoor activities.",
        "children": "Safe for outdoor play and sports.",
        "elderly": "No restrictions. Enjoy outdoor walks.",
        "asthma": "Low risk. Carry inhaler as precaution.",
        "outdoor_activity": "Excellent",
        "mask_required": False,
        "window_open": True,
    },
    "Moderate": {
        "general": "Air quality is acceptable. Unusually sensitive people should limit prolonged outdoor exertion.",
        "children": "Limit prolonged outdoor exertion.",
        "elderly": "Consider reducing outdoor activities.",
        "asthma": "Monitor symptoms. Keep medication handy.",
        "outdoor_activity": "Good",
        "mask_required": False,
        "window_open": True,
    },
    "Unhealthy for Sensitive Groups": {
        "general": "Sensitive groups should reduce outdoor activities.",
        "children": "Avoid prolonged outdoor exertion.",
        "elderly": "Reduce outdoor activities significantly.",
        "asthma": "Avoid outdoor exertion. Use air purifier indoors.",
        "outdoor_activity": "Moderate",
        "mask_required": True,
        "window_open": False,
    },
    "Unhealthy": {
        "general": "Everyone should reduce outdoor activities.",
        "children": "Avoid all outdoor activities.",
        "elderly": "Stay indoors. Use air purifier.",
        "asthma": "Stay indoors. Have emergency medication ready.",
        "outdoor_activity": "Poor",
        "mask_required": True,
        "window_open": False,
    },
    "Very Unhealthy": {
        "general": "Health alert! Avoid all outdoor activities.",
        "children": "Do not go outside. Keep windows closed.",
        "elderly": "Stay indoors. Seek medical advice if symptoms occur.",
        "asthma": "Emergency risk. Stay indoors. Contact doctor.",
        "outdoor_activity": "Very Poor",
        "mask_required": True,
        "window_open": False,
    },
    "Hazardous": {
        "general": "Emergency conditions. Everyone should avoid outdoor exposure.",
        "children": "Absolute indoor confinement required.",
        "elderly": "Medical emergency risk. Stay indoors.",
        "asthma": "Extreme emergency. Seek immediate medical attention if symptoms occur.",
        "outdoor_activity": "Hazardous",
        "mask_required": True,
        "window_open": False,
    },
}

@router.get("/advisory")
def get_health_advisory(aqi: int = Query(default=100)):
    """Get health advisory based on AQI level"""
    cat = get_aqi_category(aqi)
    label = cat["label"]
    rec = RECOMMENDATIONS.get(label, RECOMMENDATIONS["Moderate"])
    return {
        "aqi": aqi,
        "category": label,
        "color": cat["color"],
        "recommendations": rec,
        "pollutants_of_concern": ["PM2.5", "PM10", "NO2"] if aqi > 100 else ["PM2.5"],
        "health_tips": [
            "Stay hydrated throughout the day",
            "Use N95 mask if going outdoors" if aqi > 150 else "Regular mask sufficient if needed",
            "Run air purifier on high setting" if aqi > 150 else "Air purifier on low setting",
            "Avoid morning outdoor exercise" if aqi > 100 else "Morning exercise is fine",
        ]
    }
