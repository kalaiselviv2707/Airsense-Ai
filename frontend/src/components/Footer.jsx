// Footer component
import { Wind, Code2, Share2, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="glass border-t border-blue-500/10 mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-lg bg-blue-500/20 border border-blue-500/30">
                <Wind className="w-4 h-4 text-blue-400" />
              </div>
              <span className="font-bold text-gradient">AirSense AI</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              AI-powered air quality prediction for smarter, healthier cities. Built for SmartAIthon 2026.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">Navigation</h4>
            <div className="flex flex-col gap-2">
              {[['/', 'Home'], ['/dashboard', 'Dashboard'], ['/map', 'City Map'], ['/health', 'Health Advisory'], ['/admin', 'Admin']].map(([to, label]) => (
                <Link key={to} to={to} className="text-slate-400 hover:text-blue-400 text-sm transition-colors">{label}</Link>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">SmartAIthon 2026</h4>
            <p className="text-slate-400 text-sm mb-4">Predicting air quality to protect communities and enable data-driven urban planning.</p>
            <div className="flex gap-3">
              {[Code2, Share2, ExternalLink].map((Icon, i) => (
                <button key={i} className="p-2 rounded-lg bg-white/5 hover:bg-blue-500/20 text-slate-400 hover:text-blue-400 transition-all border border-white/5 hover:border-blue-500/30">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-slate-500 text-xs">© 2026 AirSense AI. Built for SmartAIthon 2026.</p>
          <p className="text-slate-500 text-xs">Powered by FastAPI + React + AI</p>
        </div>
      </div>
    </footer>
  )
}
