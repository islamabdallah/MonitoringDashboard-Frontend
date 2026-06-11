import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getServer } from '../api/servers'
import { getMetricsByServer } from '../api/metrics'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import StatusBadge from '../components/StatusBadge'
import type { ServerDetail, Metric } from '../types'

export default function ServerDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [server, setServer] = useState<ServerDetail | null>(null)
  const [metrics, setMetrics] = useState<Metric[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    Promise.all([getServer(id), getMetricsByServer(id)]).then(([s, m]) => {
      setServer(s)
      setMetrics(m.items.slice().reverse())
    }).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="flex items-center justify-center h-64 text-gray-500">Loading...</div>
  if (!server) return <div className="text-gray-500">Server not found</div>

  const chartData = metrics.map(m => ({
    time: new Date(m.collectedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    cpu:  Math.round(m.cpuUsagePercent),
    mem:  Math.round(m.memoryUsagePercent),
    disk: Math.round(m.diskUsagePercent),
    resp: Math.round(m.responseTimeMs),
  }))

  const charts = [
    { key: 'cpu',  label: 'CPU %',           color: '#3b82f6' },
    { key: 'mem',  label: 'Memory %',        color: '#a855f7' },
    { key: 'disk', label: 'Disk %',          color: '#f97316' },
    { key: 'resp', label: 'Response (ms)',   color: '#22c55e' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/" className="text-gray-500 hover:text-white text-sm">← Back</Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-semibold text-white">{server.name}</h1>
            <StatusBadge status={server.status} />
          </div>
          <p className="text-sm text-gray-500 mt-0.5">{server.host}:{server.port} · {server.environment}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'CPU',         value: `${server.latestCpuUsage?.toFixed(1) ?? '-'}%` },
          { label: 'Memory',      value: `${server.latestMemoryUsage?.toFixed(1) ?? '-'}%` },
          { label: 'Disk',        value: `${server.latestDiskUsage?.toFixed(1) ?? '-'}%` },
          { label: 'Response',    value: `${server.latestResponseTime?.toFixed(0) ?? '-'}ms` },
        ].map(s => (
          <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-white">{s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {charts.map(c => (
          <div key={c.key} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <h3 className="text-sm font-medium text-gray-300 mb-4">{c.label}</h3>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#6b7280' }} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 10, fill: '#6b7280' }} />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }} />
                <Line type="monotone" dataKey={c.key} stroke={c.color} dot={false} strokeWidth={1.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ))}
      </div>

      {/* Alert counts */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <div className="text-sm text-gray-500">Total Alerts</div>
          <div className="text-2xl font-bold text-white mt-1">{server.totalAlerts}</div>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <div className="text-sm text-gray-500">Unacknowledged</div>
          <div className="text-2xl font-bold text-red-400 mt-1">{server.unacknowledgedAlerts}</div>
        </div>
      </div>
    </div>
  )
}
