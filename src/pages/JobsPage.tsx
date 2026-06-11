export default function JobsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-lg font-semibold text-white">Background Jobs</h1>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center space-y-4">
        <p className="text-gray-400 text-sm">
          Hangfire provides a built-in dashboard for monitoring all background jobs.
        </p>
        <a href="https://localhost:7040/hangfire" target="_blank" rel="noopener noreferrer"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm px-5 py-2.5 rounded-lg transition-colors">
          Open Hangfire Dashboard →
        </a>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 text-left">
          {[
            { name: 'MetricCollectionJob', type: 'Recurring',       schedule: 'Every 2 minutes' },
            { name: 'ReportGenerationJob', type: 'Fire-and-Forget', schedule: 'On demand' },
            { name: 'MaintenanceAlertJob', type: 'Delayed',         schedule: 'On schedule' },
            { name: 'ReportContinuationJob', type: 'Continuation',  schedule: 'After report' },
          ].map(job => (
            <div key={job.name} className="bg-gray-800 rounded-lg p-3">
              <div className="text-xs font-medium text-white">{job.name}</div>
              <div className="text-xs text-blue-400 mt-0.5">{job.type}</div>
              <div className="text-xs text-gray-500 mt-0.5">{job.schedule}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
