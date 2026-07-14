// Reusable stat card with glassmorphism
import { motion } from 'framer-motion'

export default function StatCard({ icon: Icon, label, value, unit, color = 'blue', delay = 0 }) {
  const colors = {
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    green: 'text-green-400 bg-green-500/10 border-green-500/20',
    yellow: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
    red: 'text-red-400 bg-red-500/10 border-red-500/20',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-card p-4 flex items-center gap-4"
    >
      <div className={`p-2.5 rounded-xl border ${colors[color]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-slate-400 text-xs">{label}</p>
        <p className="text-white font-bold text-lg leading-tight">
          {value} <span className="text-slate-400 text-sm font-normal">{unit}</span>
        </p>
      </div>
    </motion.div>
  )
}
