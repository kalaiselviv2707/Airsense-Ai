# Admin Dashboard Router - Analytics, heatmaps, high-risk zones
import random
from fastapi import APIRouter
from app.data.mock_data import CITIES, get_aqi_category

router = APIRouter()

@router.get("/overview")
def get_admin_overview():
    """Get admin dashboard overview stats"""
    return {
        "total_cities_monitored": len(CITIES),
        "high_risk_zones": random.randint(3, 8),
        "alerts_today": random.randint(5, 20),
        "avg_aqi_all_cities": random.randint(80, 160),
        "improvement_from_yesterday": round(random.uniform(-15, 10), 1),
        "ai_interventions_suggested": random.randint(2, 10),
        "sensors_active": random.randint(45, 60),
        "data_accuracy": round(random.uniform(92, 99), 1),
    }

@router.get("/heatmap")
def get_heatmap_data():
    """Get heatmap data points for pollution visualization"""
    points = []
    base_coords = [
        (19.0760, 72.8777, "Mumbai"),
        (28.6139, 77.2090, "Delhi"),
        (12.9716, 77.5946, "Bangalore"),
    ]
    for lat, lon, city in base_coords:
        for _ in range(15):
            points.append({
                "lat": lat + random.uniform(-0.15, 0.15),
                "lon": lon + random.uniform(-0.15, 0.15),
                "intensity": round(random.uniform(0.2, 1.0), 2),
                "aqi": random.randint(50, 300),
                "city": city,
            })
    return {"heatmap_points": points}

@router.get("/high-risk-zones")
def get_high_risk_zones():
    """Get high-risk pollution zones"""
    zones = [
        {"zone": "Industrial Area - Dharavi", "city": "Mumbai", "aqi": random.randint(180, 280), "risk": "High", "population_affected": "2.1M"},
        {"zone": "Anand Vihar", "city": "Delhi", "aqi": random.randint(200, 350), "risk": "Very High", "population_affected": "1.8M"},
        {"zone": "Peenya Industrial", "city": "Bangalore", "aqi": random.randint(140, 200), "risk": "Moderate", "population_affected": "0.9M"},
        {"zone": "Manali Industrial", "city": "Chennai", "aqi": random.randint(160, 240), "risk": "High", "population_affected": "1.2M"},
    ]
    for zone in zones:
        cat = get_aqi_category(zone["aqi"])
        zone["color"] = cat["color"]
        zone["label"] = cat["label"]
    return {"zones": zones}

@router.get("/ai-interventions")
def get_ai_interventions():
    """Get AI-recommended interventions for high-pollution areas"""
    return {
        "interventions": [
            {"priority": "Critical", "action": "Implement odd-even vehicle scheme in Delhi NCR", "expected_reduction": "15-20% AQI drop", "timeline": "Immediate"},
            {"priority": "High", "action": "Restrict industrial operations in Dharavi during peak hours", "expected_reduction": "10-15% AQI drop", "timeline": "24 hours"},
            {"priority": "High", "action": "Deploy water sprinklers on major roads in Mumbai", "expected_reduction": "8-12% PM10 reduction", "timeline": "6 hours"},
            {"priority": "Medium", "action": "Increase green cover in Peenya Industrial Area", "expected_reduction": "5-8% long-term", "timeline": "3 months"},
            {"priority": "Medium", "action": "Optimize traffic signal timing to reduce idling", "expected_reduction": "6-10% NO2 reduction", "timeline": "1 week"},
        ]
    }

@router.get("/traffic-pollution")
def get_traffic_pollution():
    """Get traffic vs pollution correlation data"""
    hours = list(range(0, 24))
    return {
        "hourly_data": [
            {
                "hour": f"{h:02d}:00",
                "traffic_index": random.randint(10, 100),
                "aqi": random.randint(50, 200),
                "pm25": round(random.uniform(10, 80), 1),
            }
            for h in hours
        ]
    }
