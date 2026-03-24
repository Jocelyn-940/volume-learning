export default function Slider({ label, value, onChange, min = 1, max = 8, color = 'blue' }) {
  const colorMap = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <label className="text-white font-bold text-lg">{label}</label>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-40 h-3 rounded-full appearance-none cursor-pointer accent-blue-400"
      />
      <span className={`${colorMap[color] || 'bg-blue-500'} text-white text-2xl font-bold w-12 h-12 rounded-xl flex items-center justify-center shadow-lg`}>
        {value}
      </span>
    </div>
  )
}
