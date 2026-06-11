import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const nav = [
  { to: '/',         label: 'Dashboard' },
  { to: '/alerts',   label: 'Alerts' },
  { to: '/reports',  label: 'Reports' },
  { to: '/jobs',     label: 'Jobs' },
  { to: '/users',    label: 'Users', adminOnly: true },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gray-900 border-b border-gray-800 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="text-blue-400 font-bold text-lg">MonitoringDash</span>
          <nav className="flex gap-1">
            {nav.filter(n => !n.adminOnly || isAdmin).map(n => (
              <Link key={n.to} to={n.to}
                className={`px-3 py-1.5 rounded text-sm transition-colors ${
                  location.pathname === n.to
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-400">{user?.username}</span>
          <button onClick={handleLogout}
            className="text-sm text-gray-400 hover:text-white transition-colors">
            Logout
          </button>
        </div>
      </header>
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
