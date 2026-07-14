// Dashboard Page - Live AQI, weather, forecasts, trend charts
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend, Filler
} from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'
import { Thermometer, Droplets, Wind, Eye, RefreshCw, TrendingUp } from 'lucide-react'
import { aqiService, weatherService } from '../services/api'
import { useFetch, getAqiColor } from '../hooks/useFetch'
import AqiGauge from '../components/AqiGauge'
import StatCard from '../components/StatCard'
import CitySelector from '../components/CitySelector'
import Loader from '../components/Loader'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler)

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } }, tooltip: { mode: 'index' } },
  scales: {
    x: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(59,130,246,0.05)' } },
    y: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(59,130,246,0.08)' } },
  },
}

export default function Dashboard() {
  const [city, setCity] = useState('Mumbai')

  const { data: aqiData, loading: aqiLoading, refetch: refetchAqi } = useFetch(() => aqiService.getLive(city), [city])
  const { data: weatherData, loading: weatherLoading } = useFetch(() => weatherService.getCurrent(city), [city])
  const { data: forecastData, loading: forecastLoading } = useFetch(() => aqiService.getForecast(city), [city])
  const { data: trendData, loading: trendLoading } = useFetch(() => aqiService.getTrend(city, 24), [city])

  const trend = trendData?.trend || []
  const forecast = forecastData?.forecast || []

  const lineChartData = {
    labels: trend.map(t => t.time),
    datasets: [
      {
        label: 'AQI',
        data: trend.map(t => t.aqi),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 2,
      },
      {
        label: 'PM2.5',
        data: trend.map(t => t.pm25),
        borderColor: '#34d399',
        backgroundColor: 'transparent',
        tension: 0.4,
        pointRadius: 2,
      },
    ],
  }

  const barChartData = {
    labels: trend.slice(-12).map(t => t.time),
    datasets: [{
      label: 'PM10',
      data: trend.slice(-12).map(t => t.pm10),
      backgroundColor: 'rgba(139,92,246,0.6)',
      borderColor: '#8b5cf6',
      borderWidth: 1,
      borderRadius: 4,
    }],
  }

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">Air Quality Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Real-time monitoring & AI predictions</p>
          </div>
          <div className="flex items-center gap-3">
            <CitySelector value={city} onChange={setCity} />
            <button
              onClick={refetchAqi}
              className="p-2 rounded-lg glass border border-blue-500/20 text-slate-400 hover:text-blue-400 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live AQI + Gauge */}
        {aqiLoading ? <Loader text="Fetching live AQI..." /> : aqiData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 mb-6 flex flex-col md:flex-row items-center gap-6"
          >
            <AqiGauge aqi={aqiData.aqi} />
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <span className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: aqiData.color }} />
                <span className="text-sm font-medium" style={{ color: aqiData.color }}>{aqiData.label}</span>
              </div>
              <h2 className="text-5xl font-black text-white mb-1">{aqiData.aqi}</h2>
              <p className="text-slate-400 text-sm mb-4">{aqiData.health_message}</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'PM2.5', value: aqiData.pm25, unit: 'µg/m³' },
                  { label: 'PM10', value: aqiData.pm10, unit: 'µg/m³' },
                  { label: 'NO₂', value: aqiData.no2, unit: 'ppb' },
                  { label: 'O₃', value: aqiData.o3, unit: 'ppb' },
                  { label: 'CO', value: aqiData.co, unit: 'ppm' },
                  { label: 'SO₂', value: aqiData.so2, unit: 'ppb' },
                ].map(({ label, value, unit }) => (
                  <div key={label} className="glass rounded-lg p-2 text-center">
                    <p className="text-slate-400 text-xs">{label}</p>
                    <p className="text-white font-semibold text-sm">{value}</p>
                    <p className="text-slate-500 text-xs">{unit}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Weather Cards */}
        {!weatherLoading && weatherData && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <StatCard icon={Thermometer} label="Temperature" value={weatherData.temperature} unit="°C" color="red" delay={0} />
            <StatCard icon={Droplets} label="Humidity" value={weatherData.humidity} unit="%" color="blue" delay={0.1} />
            <StatCard icon={Wind} label="Wind Speed" value={weatherData.wind_speed} unit="km/h" color="green" delay={0.2} />
            <StatCard icon={Eye} label="Visibility" value={weatherData.visibility} unit="km" color="purple" delay={0.3} />
          </div>
        )}

        {/* Forecast Cards */}
        {!forecastLoading && forecast.length > 0 && (
          <div className="mb-6">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              AI Forecast
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {forecast.map(({ period, aqi, label, color, confidence }, i) => (
                <motion.div
                  key={period}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-5"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-slate-400 text-sm font-medium">{period} Forecast</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {Math.round(confidence * 100)}% confidence
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}` }} />
                    <span className="text-3xl font-black text-white">{aqi}</span>
                  </div>
                  <p className="text-sm mt-1" style={{ color }}>{label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Charts */}
        {!trendLoading && trend.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-5">
              <h3 className="text-white font-semibold mb-4 text-sm">24-Hour AQI & PM2.5 Trend</h3>
              <div className="h-56">
                <Line data={lineChartData} options={chartOptions} />
              </div>
            </div>
            <div className="glass-card p-5">
              <h3 className="text-white font-semibold mb-4 text-sm">PM10 Levels (Last 12 Hours)</h3>
              <div className="h-56">
                <Bar data={barChartData} options={chartOptions} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
