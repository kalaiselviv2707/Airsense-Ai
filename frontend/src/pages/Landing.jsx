// Landing Page - Hero, Features, About, CTA
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Wind, BarChart3, Map, Heart, Shield, Zap, Globe, Brain } from 'lucide-react'

const features = [
  { icon: Brain, title: 'AI-Powered Predictions', desc: 'Machine learning models forecast AQI up to 72 hours ahead with high accuracy.', color: 'blue' },
  { icon: Globe, title: 'Real-Time Monitoring', desc: 'Live data from sensors across smart cities updated every minute.', color: 'green' },
  { icon: Map, title: 'Interactive City Map', desc: 'Color-coded pollution zones with clickable markers for detailed insights.', color: 'purple' },
  { icon: Heart, title: 'Health Advisories', desc: 'Personalized recommendations for children, elderly, and sensitive groups.', color: 'red' },
  { icon: BarChart3, title: 'Trend Analytics', desc: 'Historical charts and forecasts to understand pollution patterns.', color: 'yellow' },
  { icon: Shield, title: 'Admin Intelligence', desc: 'AI-driven intervention recommendations for city administrators.', color: 'blue' },
]

const stats = [
  { value: '6+', label: 'Cities Monitored' },
  { value: '72h', label: 'Forecast Window' },
  { value: '95%', label: 'Prediction Accuracy' },
  { value: '24/7', label: 'Live Monitoring' },
]

const colorMap = {
  blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  green: 'text-green-400 bg-green-500/10 border-green-500/20',
  purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  red: 'text-red-400 bg-red-500/10 border-red-500/20',
  yellow: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-grid">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/20 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-slate-300">SmartAIthon 2026 — AI for Smart Cities</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black mb-6 leading-tight"
          >
            Predict Air{' '}
            <span className="text-gradient">Before You</span>
            <br />Breathe
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            AirSense AI uses advanced machine learning to predict Air Quality Index for smart cities —
            empowering citizens and administrators with real-time insights and 72-hour forecasts.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/dashboard"
              className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg transition-all duration-200 glow-blue flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              View Live Dashboard
            </Link>
            <Link
              to="/map"
              className="px-8 py-4 rounded-xl glass border border-blue-500/30 hover:border-blue-500/60 text-white font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Map className="w-5 h-5" />
              Explore City Map
            </Link>
          </motion.div>

          {/* Floating AQI preview cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-16 flex flex-wrap justify-center gap-3"
          >
            {[
              { city: 'Mumbai', aqi: 87, color: '#ffff00' },
              { city: 'Delhi', aqi: 198, color: '#ff0000' },
              { city: 'Bangalore', aqi: 52, color: '#00e400' },
              { city: 'Chennai', aqi: 134, color: '#ff7e00' },
            ].map(({ city, aqi, color }) => (
              <div key={city} className="glass-card px-4 py-3 flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }} />
                <span className="text-slate-300 text-sm">{city}</span>
                <span className="text-white font-bold text-sm">AQI {aqi}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 text-center"
            >
              <p className="text-3xl font-black text-gradient mb-1">{value}</p>
              <p className="text-slate-400 text-sm">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Everything You Need to <span className="text-gradient">Breathe Smarter</span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              A complete platform for air quality monitoring, prediction, and actionable health insights.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, desc, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 hover:border-blue-500/40 transition-all duration-300 group"
              >
                <div className={`inline-flex p-3 rounded-xl border mb-4 ${colorMap[color]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-blue-500/20 border border-blue-500/30">
                <Wind className="w-6 h-6 text-blue-400" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">About AirSense AI</h2>
            </div>
            <p className="text-slate-300 leading-relaxed mb-4">
              AirSense AI is an intelligent air quality monitoring and prediction platform built for the SmartAIthon 2026 hackathon.
              It combines real-time sensor data, weather patterns, and machine learning to deliver accurate AQI forecasts for smart cities.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              Our platform empowers city administrators with AI-driven intervention recommendations, helps citizens make informed
              decisions about outdoor activities, and provides specialized health advisories for vulnerable populations.
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-200 glow-blue"
            >
              <BarChart3 className="w-5 h-5" />
              Explore the Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
