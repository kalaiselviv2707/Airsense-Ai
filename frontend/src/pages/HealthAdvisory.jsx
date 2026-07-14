// Health Advisory Page - Personalized recommendations based on AQI
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Baby, Users, Wind, CheckCircle, XCircle, AlertTriangle, Thermometer } from 'lucide-react'
import { healthService } from '../services/api'
import { useFetch } from '../hooks/useFetch'
import Loader from '../components/Loader'

const riskGroups = [
  { key: 'children', label: 'Children', icon: Baby, color: 'blue' },
  { key: 'elderly', label: 'Elderly', icon: Users, color: 'purple' },
  { key: 'asthma', label: 'Asthma Patients', icon: Wind, color: 'red' },
  { key: 'general', label: 'General Public', icon: Heart, color: 'green' },
]

const colorMap = {
  blue: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
  purple: 'border-purple-500/30 bg-purple-500/10 text-purple-400',
  red: 'border-red-500/30 bg-red-500/10 text-red-400',
  green: 'border-green-500/30 bg-green-500/10 text-green-400',
}

export default function HealthAdvisory() {
  const [aqi, setAqi] = useState(120)
  const [inputAqi, setInputAqi] = useState(120)

  const { data, loading } = useFetch(() => healthService.getAdvisory(aqi), [aqi])

  const handleSubmit = (e) => {
    e.preventDefault()
    setAqi(Number(inputAqi))
  }

  const activityColors = {
    Excellent: 'text-green-400',
    Good: 'text-green-400',
    Moderate: 'text-yellow-400',
    Poor: 'text-orange-400',
    'Very Poor': 'text-red-400',
    Hazardous: 'text-red-600',
  }

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white">Health Advisory</h1>
          <p className="text-slate-400 text-sm mt-1">Personalized recommendations based on current AQI levels</p>
        </div>

        {/* AQI Input */}
        <div className="glass-card p-6 mb-6">
          <h3 className="text-white font-semibold mb-4">Check Advisory for AQI Level</h3>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <input
                type="range"
                min="0"
                max="500"
                value={inputAqi}
                onChange={e => setInputAqi(e.target.value)}
                className="w-full accent-blue-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0 (Good)</span>
                <span className="text-white font-bold text-base">AQI: {inputAqi}</span>
                <span>500 (Hazardous)</span>
              </div>
            </div>
            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors"
            >
              Get Advisory
            </button>
          </form>
        </div>

        {loading ? <Loader text="Generating health advisory..." /> : data && (
          <>
            {/* AQI Status Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 mb-6 flex flex-col sm:flex-row items-center gap-4"
              style={{ borderColor: `${data.color}40` }}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black text-white"
                  style={{ backgroundColor: `${data.color}30`, border: `2px solid ${data.color}` }}>
                  {data.aqi}
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Current AQI Level</p>
                  <p className="text-xl font-bold" style={{ color: data.color }}>{data.category}</p>
                </div>
              </div>
              <div className="flex-1 sm:text-right">
                <div className="flex flex-wrap gap-2 sm:justify-end">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass border border-white/10">
                    {data.recommendations.mask_required
                      ? <XCircle className="w-4 h-4 text-red-400" />
                      : <CheckCircle className="w-4 h-4 text-green-400" />}
                    <span className="text-xs text-slate-300">
                      {data.recommendations.mask_required ? 'Mask Required' : 'No Mask Needed'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass border border-white/10">
                    {data.recommendations.window_open
                      ? <CheckCircle className="w-4 h-4 text-green-400" />
                      : <XCircle className="w-4 h-4 text-red-400" />}
                    <span className="text-xs text-slate-300">
                      {data.recommendations.window_open ? 'Windows OK' : 'Keep Windows Closed'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass border border-white/10">
                    <Thermometer className="w-4 h-4 text-blue-400" />
                    <span className={`text-xs font-medium ${activityColors[data.recommendations.outdoor_activity]}`}>
                      Outdoor: {data.recommendations.outdoor_activity}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Risk Group Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {riskGroups.map(({ key, label, icon: Icon, color }, i) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-5"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-xl border ${colorMap[color]}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-white font-semibold">{label}</h3>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{data.recommendations[key]}</p>
                </motion.div>
              ))}
            </div>

            {/* Health Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6 mb-6"
            >
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                Health Tips
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.health_tips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <p className="text-slate-300 text-sm">{tip}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Pollutants of Concern */}
            {data.pollutants_of_concern.length > 0 && (
              <div className="glass-card p-5">
                <h3 className="text-white font-semibold mb-3 text-sm">Pollutants of Concern</h3>
                <div className="flex flex-wrap gap-2">
                  {data.pollutants_of_concern.map(p => (
                    <span key={p} className="px-3 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
