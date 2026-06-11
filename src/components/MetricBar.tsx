export default function MetricBar({ label, value, unit = '%', color = 'blue' }: {
  label: string; value?: number; unit?: string; color?: string
}) {
  const v = value ?? 0
  const barColor = v > 90 ? 'bg-red-500' : v > 75 ? 'bg-yellow-500' : `bg-${color}-500`
  return (
    <div>
      <div className="flex justify-between text-xs text-gray-400 mb-1">
        <span>{label}</span>
        <span>{v.toFixed(1)}{unit}</span>
      </div>
      <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${Math.min(v, 100)}%` }} />
      </div>
    </div>
  )
}
