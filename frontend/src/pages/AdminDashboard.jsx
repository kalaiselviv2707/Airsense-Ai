// Admin Dashboard - Heatmaps, high-risk zones, AI interventions, analytics
import { motion } from 'framer-motion'
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend
} from 'chart.js'
import { Bar, Line } from 'react-chartjs-2'
import { Shield, AlertTriangle, Zap, Activity, TrendingDown, Cpu } from 'lucide-react'
import { adminService } from '../services/api'
import { useFetch } from '../hooks/useFetch'
import Loader from '../components/Loader'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend)

const chartOpts = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#94a3b8', font: { size: 10 } } } },
  scales: {
    x: { ticks: { color: '#64748b', font: { size: 9 }, maxTicksLimit: 8 }, grid: { color: 'rgba(59,130,246,0.05)' } },
    y: { ticks: { color: '#64748b', font: { size: 9 } }, grid: { color: 'rgba(59,130,246,0.08)' } },
  },
}

const priorityColors = {
  Critical: 'text-red-400 bg-red-500/10 border-red-500/30',
  High: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
  Medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
}

export default function AdminDashboard() {
  const { data: overview, loading: overviewLoading } = useFetch(adminService.getOverview)
  const { data: zonesData, loading: zonesLoading } = useFetch(adminService.getHighRiskZones)
  const { data: interventionsData, loading: interventionsLoading } = useFetch(adminService.getAiInterventions)
  const { data: trafficData, loading: trafficLoading } = useFetch(adminService.getTrafficPollution)

  const hourlyData = trafficData?.hourly_data || []

  const trafficChartData = {
    labels: hourlyData.map(d => d.hour),
    datasets: [
      {
        label: 'Traffic Index',
        data: hourlyData.map(d => d.traffic_index),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.1)',
        tension: 0.4,
        yAxisID: 'y',
      },
      {
        label: 'AQI',
        data: hourlyData.map(d => d.aqi),
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245,158,11,0.1)',
        tension: 0.4,
        yAxisID: 'y',
      },
    ],
  }

  const pm25ChartData = {
    labels: hourlyData.map(d => d.hour),
    datasets: [{
      label: 'PM2.5 (µg/m³)',
      data: hourlyData.map(d => d.pm25),
      backgroundColor: hourlyData.map(d => d.pm25 > 60 ? 'rgba(239,68,68,0.7)' : 'rgba(34,197,94,0.7)'),
      borderRadius: 3,
    }],
  }

  const dualAxisOpts = {
    ...chartOpts,
    scales: {
      ...chartOpts.scales,
      y: { ...chartOpts.scales.y, position: 'left' },
    },
  }

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 rounded-xl bg-blue-500/20 border border-blue-500/30">
            <Shield className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-slate-400 text-sm mt-0.5">City-wide analytics & AI intervention center</p>
          </div>
        </div>

        {/* Overview Stats */}
        {overviewLoading ? <Loader /> : overview && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { icon: Activity, label: 'Cities Monitored', value: overview.total_cities_monitored, color: 'blue' },
              { icon: AlertTriangle, label: 'High Risk Zones', value: overview.high_risk_zones, color: 'red' },
              { icon: Zap, label: 'Alerts Today', value: overview.alerts_today, color: 'yellow' },
              { icon: Cpu, label: 'Active Sensors', value: overview.sensors_active, color: 'green' },
            ].map(({ icon: Icon, label, value, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-4"
              >
                <div className={`inline-flex p-2 rounded-lg mb-3 border ${
                  color === 'blue' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                  color === 'red' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                  color === 'yellow' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' :
                  'bg-green-500/10 border-green-500/20 text-green-400'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-2xl font-black text-white">{value}</p>
                <p className="text-slate-400 text-xs mt-0.5">{label}</p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Overview secondary stats */}
        {overview && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Avg AQI All Cities', value: overview.avg_aqi_all_cities },
              { label: 'Change from Yesterday', value: `${overview.improvement_from_yesterday > 0 ? '+' : ''}${overview.improvement_from_yesterday}` },
              { label: 'AI Interventions', value: overview.ai_interventions_suggested },
              { label: 'Data Accuracy', value: `${overview.data_accuracy}%` },
            ].map(({ label, value }) => (
              <div key={label} className="glass-card p-4 text-center">
                <p className="text-2xl font-black text-gradient">{value}</p>
                <p className="text-slate-400 text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>
        )}

        {/* High Risk Zones */}
        {!zonesLoading && zonesData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 mb-6"
          >
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              High-Risk Pollution Zones
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    {['Zone', 'City', 'AQI', 'Status', 'Risk Level', 'Population Affected'].map(h => (
                      <th key={h} className="text-left text-slate-400 font-medium pb-3 pr-4 text-xs">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {zonesData.zones.map((zone, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                      <td className="py-3 pr-4 text-white font-medium">{zone.zone}</td>
                      <td className="py-3 pr-4 text-slate-300">{zone.city}</td>
                      <td className="py-3 pr-4">
                        <span className="font-bold" style={{ color: zone.color }}>{zone.aqi}</span>
                      </td>
                      <td className="py-3 pr-4">
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: `${zone.color}20`, color: zone.color }}>
                          {zone.label}
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${
                          zone.risk === 'Very High' ? 'text-red-400 bg-red-500/10 border-red-500/20' :
                          zone.risk === 'High' ? 'text-orange-400 bg-orange-500/10 border-orange-500/20' :
                          'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
                        }`}>{zone.risk}</span>
                      </td>
                      <td className="py-3 text-slate-300">{zone.population_affected}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* AI Interventions */}
        {!interventionsLoading && interventionsData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 mb-6"
          >
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-400" />
              AI Intervention Recommendations
            </h3>
            <div className="space-y-3">
              {interventionsData.interventions.map((item, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-blue-500/20 transition-colors">
                  <span className={`text-xs px-2 py-1 rounded-full border font-medium shrink-0 ${priorityColors[item.priority]}`}>
                    {item.priority}
                  </span>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{item.action}</p>
                    <div className="flex flex-wrap gap-3 mt-1">
                      <span className="text-xs text-green-400 flex items-center gap-1">
                        <TrendingDown className="w-3 h-3" /> {item.expected_reduction}
                      </span>
                      <span className="text-xs text-slate-400">Timeline: {item.timeline}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Traffic & Pollution Charts */}
        {!trafficLoading && hourlyData.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-5">
              <h3 className="text-white font-semibold mb-4 text-sm">Traffic vs AQI Correlation (24h)</h3>
              <div className="h-56">
                <Line data={trafficChartData} options={dualAxisOpts} />
              </div>
            </div>
            <div className="glass-card p-5">
              <h3 className="text-white font-semibold mb-4 text-sm">PM2.5 Hourly Distribution</h3>
              <div className="h-56">
                <Bar data={pm25ChartData} options={chartOpts} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
