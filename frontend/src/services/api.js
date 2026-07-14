// Centralized API service for AirSense AI
import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// AQI endpoints
export const aqiService = {
  getLive: (city = 'Mumbai') => api.get(`/aqi/live?city=${city}`),
  getForecast: (city = 'Mumbai') => api.get(`/aqi/forecast?city=${city}`),
  getTrend: (city = 'Mumbai', hours = 24) => api.get(`/aqi/trend?city=${city}&hours=${hours}`),
  getAllCities: () => api.get('/aqi/cities'),
}

// Weather endpoints
export const weatherService = {
  getCurrent: (city = 'Mumbai') => api.get(`/weather/current?city=${city}`),
}

// Health advisory endpoints
export const healthService = {
  getAdvisory: (aqi = 100) => api.get(`/health/advisory?aqi=${aqi}`),
}

// Admin endpoints
export const adminService = {
  getOverview: () => api.get('/admin/overview'),
  getHeatmap: () => api.get('/admin/heatmap'),
  getHighRiskZones: () => api.get('/admin/high-risk-zones'),
  getAiInterventions: () => api.get('/admin/ai-interventions'),
  getTrafficPollution: () => api.get('/admin/traffic-pollution'),
}

// Map endpoints
export const mapService = {
  getMarkers: () => api.get('/map/markers'),
  getZones: () => api.get('/map/zones'),
}

export default api
