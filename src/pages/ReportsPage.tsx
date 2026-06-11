import { useEffect, useState } from 'react'
import { getReports, generateReport } from '../api/reports'
import { getServers } from '../api/servers'
import StatusBadge from '../components/StatusBadge'
import type { Report, Server } from '../types'

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [servers, setServers] = useState<Server[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ serverId: '', title: '', fromDate: '', toDate: '' })
  const [generating, setGenerating] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const [r, s] = await Promise.all([getReports(), getServers(1, 50)])
      setReports(r.items)
      setServers(s.items)
      if (s.items.length > 0) setForm(f => ({ ...f, serverId: s.items[0].id }))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    setGenerating(true)
    try {
      await generateReport(form.serverId, form.title, form.fromDate, form.toDate)
      await load()
      setForm(f => ({ ...f, title: '', fromDate: '', toDate: '' }))
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-lg font-semibold text-white">Reports</h1>

      {/* Generate form */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <h2 className="text-sm font-medium text-gray-300 mb-3">Generate Report</h2>
        <form onSubmit={handleGenerate} className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <select value={form.serverId} onChange={e => setForm(f => ({ ...f, serverId: e.target.value }))}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500">
            {servers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <input type="text" placeholder="Report title" value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
          <input type="datetime-local" value={form.fromDate}
            onChange={e => setForm(f => ({ ...f, fromDate: e.target.value }))} required
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
          <input type="datetime-local" value={form.toDate}
            onChange={e => setForm(f => ({ ...f, toDate: e.target.value }))} required
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
          <button type="submit" disabled={generating}
            className="col-span-2 md:col-span-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm py-2 rounded-lg transition-colors">
            {generating ? 'Generating...' : 'Generate Report'}
          </button>
        </form>
      </div>

      {/* Reports list */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : (
        <div className="space-y-2">
          {reports.map(report => (
            <div key={report.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-white text-sm">{report.title}</span>
                  <StatusBadge status={report.status} />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {report.serverName} · {new Date(report.fromDate).toLocaleDateString()} — {new Date(report.toDate).toLocaleDateString()}
                </p>
                {report.errorMessage && <p className="text-xs text-red-400 mt-1">{report.errorMessage}</p>}
              </div>
              <span className="text-xs text-gray-600">{new Date(report.createdAt).toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
