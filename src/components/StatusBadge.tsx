const colors: Record<string, string> = {
  Online:    'bg-green-900 text-green-300',
  Offline:   'bg-red-900 text-red-300',
  Degraded:  'bg-yellow-900 text-yellow-300',
  Critical:  'bg-red-900 text-red-300',
  High:      'bg-orange-900 text-orange-300',
  Medium:    'bg-yellow-900 text-yellow-300',
  Low:       'bg-blue-900 text-blue-300',
  Completed: 'bg-green-900 text-green-300',
  Processing:'bg-blue-900 text-blue-300',
  Pending:   'bg-gray-700 text-gray-300',
  Failed:    'bg-red-900 text-red-300',
}

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[status] ?? 'bg-gray-700 text-gray-300'}`}>
      {status}
    </span>
  )
}
