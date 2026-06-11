import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getServers } from '../api/servers'
import { getLatestMetrics, type LatestMetric } from '../api/metrics'
import { useSignalR } from '../hooks/useSignalR'
import StatusBadge from '../components/StatusBadge'
import MetricBar from '../components/MetricBar'
import type { Server } from '../types'

export default function DashboardPage() {
  const [servers, setServers] = useState<Server[]>([])
  const [metrics, setMetrics] = useState<Record<string, LatestMetric>>({})
  const [loading, setLoading] = useState(true)
  const [alert, setAlert] = useState<string | null>(null)

  const loadData = async () => {
    try {
      const [svrs, mets] = await Promise.all([getServers(1, 50), getLatestMetrics()])
      setServers(svrs.items)
      const metMap: Record<string, LatestMetric> = {}
      mets.forEach(m => { metMap[m.serverId] = m })
      setMetrics(metMap)
    } finally {
      setLoading(false)
    }
  }

  const onMetricUpdated = useCallback((data: any) => {
    setMetrics(prev => ({ ...prev, [data.serverId]: data }))
  }, [])

  const onAlertTriggered = useCallback((data: any) => {
    setAlert(`🔴 ${data.title}`)
    setTimeout(() => setAlert(null), 5000)
  }, [])

  useSignalR(onMetricUpdated, onAlertTriggered)

  useEffect(() => { loadData() }, [])

  const online  = servers.filter(s => s.status === 'Online').length
  const degraded = servers.filter(s => s.status === 'Degraded').length
  const offline  = servers.filter(s => s.status === 'Offline').length

  if (loading) return <div className="flex items-center justify-center h-64 text-gray-500">Loading...</div>

  return (
    <div className="space-y-6">
      {alert && (
        <div className="bg-red-950 border border-red-700 rounded-lg px-4 py-2 text-red-300 text-sm">{alert}</div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Online',   value: online,   color: 'text-green-400' },
          { label: 'Degraded', value: degraded, color: 'text-yellow-400' },
          { label: 'Offline',  value: offline,  color: 'text-red-400' },
        ].map(s => (
          <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
            <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Server grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {servers.map(server => {
          const m = metrics[server.id]
          return (
            <Link key={server.id} to={`/servers/${server.id}`}
              className="bg-gray-900 border border-gray-800 hover:border-gray-600 rounded-xl p-4 transition-colors block">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-medium text-white text-sm">{server.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{server.host}:{server.port}</div>
                </div>
                <StatusBadge status={server.status} />
              </div>
              {m ? (
                <div className="space-y-2">
                  <MetricBar label="CPU"    value={m.cpuUsagePercent}    color="blue" />
                  <MetricBar label="Memory" value={m.memoryUsagePercent} color="purple" />
                  <MetricBar label="Disk"   value={m.diskUsagePercent}   color="orange" />
                </div>
              ) : (
                <p className="text-xs text-gray-600 text-center py-2">No metrics yet</p>
              )}
              {server.environment && (
                <div className="mt-3 pt-2 border-t border-gray-800">
                  <span className="text-xs text-gray-600">{server.environment}</span>
                </div>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
