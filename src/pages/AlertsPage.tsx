import { useEffect, useState } from 'react'
import { getAlerts, acknowledgeAlert } from '../api/alerts'
import StatusBadge from '../components/StatusBadge'
import type { Alert } from '../types'

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<boolean | undefined>(undefined)

  const load = async () => {
    setLoading(true)
    try {
      const data = await getAlerts(1, filter)
      setAlerts(data.items)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [filter])

  const handleAck = async (id: string) => {
    await acknowledgeAlert(id)
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, isAcknowledged: true } : a))
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-white">Alerts</h1>
        <div className="flex gap-2">
          {[
            { label: 'All',   value: undefined },
            { label: 'Open',  value: false },
            { label: 'Closed',value: true },
          ].map(f => (
            <button key={f.label} onClick={() => setFilter(f.value)}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                filter === f.value ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'
              }`}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-500">Loading...</div>
      ) : alerts.length === 0 ? (
        <div className="text-center py-16 text-gray-500">No alerts found</div>
      ) : (
        <div className="space-y-2">
          {alerts.map(alert => (
            <div key={alert.id}
              className={`bg-gray-900 border rounded-xl p-4 flex items-start gap-4 ${
                alert.isAcknowledged ? 'border-gray-800 opacity-60' : 'border-gray-700'
              }`}>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-white text-sm">{alert.title}</span>
                  <StatusBadge status={alert.severity} />
                  {alert.isAcknowledged && <StatusBadge status="Completed" />}
                </div>
                <p className="text-xs text-gray-500 mt-1">{alert.message}</p>
                <p className="text-xs text-gray-600 mt-1">
                  {alert.serverName} · {new Date(alert.triggeredAt).toLocaleString()}
                </p>
              </div>
              {!alert.isAcknowledged && (
                <button onClick={() => handleAck(alert.id)}
                  className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap">
                  Acknowledge
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
