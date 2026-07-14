// AQI Gauge Meter - SVG arc-based gauge
export default function AqiGauge({ aqi = 0 }) {
  const max = 500
  const pct = Math.min(aqi / max, 1)
  const angle = pct * 180 - 90 // -90 to 90 degrees

  const getColor = () => {
    if (aqi <= 50) return '#00e400'
    if (aqi <= 100) return '#ffff00'
    if (aqi <= 150) return '#ff7e00'
    if (aqi <= 200) return '#ff0000'
    if (aqi <= 300) return '#8f3f97'
    return '#7e0023'
  }

  const color = getColor()

  // SVG arc path helper
  const polarToCartesian = (cx, cy, r, deg) => {
    const rad = ((deg - 90) * Math.PI) / 180
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
  }

  const describeArc = (cx, cy, r, startDeg, endDeg) => {
    const s = polarToCartesian(cx, cy, r, startDeg)
    const e = polarToCartesian(cx, cy, r, endDeg)
    const large = endDeg - startDeg > 180 ? 1 : 0
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`
  }

  const needleEnd = polarToCartesian(100, 100, 70, angle * 1 + 90)

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 120" className="w-48 h-28">
        {/* Background arc */}
        <path d={describeArc(100, 100, 70, 180, 360)} fill="none" stroke="#1e293b" strokeWidth="14" strokeLinecap="round" />
        {/* Colored arc */}
        <path d={describeArc(100, 100, 70, 180, 180 + pct * 180)} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" />
        {/* Needle */}
        <line x1="100" y1="100" x2={needleEnd.x} y2={needleEnd.y} stroke={color} strokeWidth="3" strokeLinecap="round" />
        <circle cx="100" cy="100" r="5" fill={color} />
        {/* AQI Value */}
        <text x="100" y="95" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold">{aqi}</text>
        <text x="100" y="112" textAnchor="middle" fill="#94a3b8" fontSize="9">AQI</text>
      </svg>
      {/* Scale labels */}
      <div className="flex justify-between w-48 -mt-1 px-2">
        <span className="text-xs text-slate-500">0</span>
        <span className="text-xs text-slate-500">250</span>
        <span className="text-xs text-slate-500">500</span>
      </div>
    </div>
  )
}
