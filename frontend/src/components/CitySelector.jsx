// City selector dropdown
const CITIES = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune']

export default function CitySelector({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="glass px-3 py-2 rounded-lg text-sm text-white border border-blue-500/20 bg-transparent focus:outline-none focus:border-blue-500/50 cursor-pointer"
    >
      {CITIES.map(city => (
        <option key={city} value={city} className="bg-slate-900">{city}</option>
      ))}
    </select>
  )
}
