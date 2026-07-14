// Smart City Map Page - Leaflet map with AQI markers and pollution zones
import { useEffect } from 'react'
import { MapContainer, TileLayer, CircleMarker, Circle, Popup, useMap } from 'react-leaflet'
import { motion } from 'framer-motion'
import { MapPin, Info } from 'lucide-react'
import { mapService } from '../services/api'
import { useFetch } from '../hooks/useFetch'
import Loader from '../components/Loader'
import 'leaflet/dist/leaflet.css'

// Fix Leaflet default icon issue with Vite
import L from 'leaflet'
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function MapBounds({ markers }) {
  const map = useMap()
  useEffect(() => {
    if (markers?.length) {
      const bounds = markers.map(m => [m.lat, m.lon])
      map.fitBounds(bounds, { padding: [40, 40] })
    }
  }, [markers, map])
  return null
}

export default function CityMap() {
  const { data: markersData, loading: markersLoading } = useFetch(mapService.getMarkers)
  const { data: zonesData, loading: zonesLoading } = useFetch(mapService.getZones)

  const markers = markersData?.markers || []
  const zones = zonesData?.zones || []

  const loading = markersLoading || zonesLoading

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">Smart City Map</h1>
            <p className="text-slate-400 text-sm mt-1">Interactive pollution zones & real-time AQI markers</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-blue-500/20">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-slate-300">{markers.length} cities tracked</span>
          </div>
        </div>

        {/* Legend */}
        <div className="glass-card p-4 mb-4 flex flex-wrap gap-4 items-center">
          <span className="text-slate-400 text-xs font-medium flex items-center gap-1"><Info className="w-3 h-3" /> AQI Legend:</span>
          {[
            { label: 'Good (0-50)', color: '#00e400' },
            { label: 'Moderate (51-100)', color: '#ffff00' },
            { label: 'Sensitive (101-150)', color: '#ff7e00' },
            { label: 'Unhealthy (151-200)', color: '#ff0000' },
            { label: 'Very Unhealthy (201-300)', color: '#8f3f97' },
            { label: 'Hazardous (300+)', color: '#7e0023' },
          ].map(({ label, color }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
              <span className="text-xs text-slate-400">{label}</span>
            </div>
          ))}
        </div>

        {/* Map */}
        {loading ? <Loader text="Loading map data..." /> : (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card overflow-hidden"
            style={{ height: '560px' }}
          >
            <MapContainer
              center={[20.5937, 78.9629]}
              zoom={5}
              style={{ height: '100%', width: '100%', background: '#0f172a' }}
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://carto.com/">CARTO</a>'
              />
              <MapBounds markers={markers} />

              {/* Pollution zone circles */}
              {zones.map((zone, i) => (
                <Circle
                  key={i}
                  center={zone.center}
                  radius={zone.radius_km * 1000}
                  pathOptions={{
                    color: zone.color,
                    fillColor: zone.color,
                    fillOpacity: zone.opacity,
                    weight: 1,
                  }}
                />
              ))}

              {/* City markers */}
              {markers.map(marker => (
                <CircleMarker
                  key={marker.id}
                  center={[marker.lat, marker.lon]}
                  radius={14}
                  pathOptions={{
                    color: marker.color,
                    fillColor: marker.color,
                    fillOpacity: 0.85,
                    weight: 2,
                  }}
                >
                  <Popup>
                    <div className="min-w-[180px]">
                      <h3 className="font-bold text-base mb-2">{marker.name}</h3>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-500">AQI</span>
                          <span className="font-bold" style={{ color: marker.color }}>{marker.aqi}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Status</span>
                          <span className="font-medium">{marker.label}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">PM2.5</span>
                          <span>{marker.pm25} µg/m³</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">PM10</span>
                          <span>{marker.pm10} µg/m³</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Humidity</span>
                          <span>{marker.humidity}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Wind</span>
                          <span>{marker.wind_speed} km/h</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2 border-t pt-2">{marker.health}</p>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </motion.div>
        )}

        {/* City AQI Summary */}
        {markers.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-4">
            {markers.map(marker => (
              <div key={marker.id} className="glass-card p-3 text-center">
                <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: marker.color, boxShadow: `0 0 8px ${marker.color}` }} />
                <p className="text-white font-bold text-lg">{marker.aqi}</p>
                <p className="text-slate-400 text-xs">{marker.name}</p>
                <p className="text-xs mt-0.5" style={{ color: marker.color }}>{marker.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
