import { useEffect, useState } from 'react'
import { getUsers } from '../api/users'
import type { User } from '../types'

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getUsers().then(setUsers).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex items-center justify-center h-64 text-gray-500">Loading...</div>

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-white">Users</h1>
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left text-gray-500 font-medium px-4 py-3">Username</th>
              <th className="text-left text-gray-500 font-medium px-4 py-3">Email</th>
              <th className="text-left text-gray-500 font-medium px-4 py-3">Roles</th>
              <th className="text-left text-gray-500 font-medium px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr key={user.id} className={`border-b border-gray-800 ${i % 2 === 0 ? '' : 'bg-gray-800/30'}`}>
                <td className="px-4 py-3 text-white font-medium">{user.username}</td>
                <td className="px-4 py-3 text-gray-400">{user.email}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 flex-wrap">
                    {user.roles.map(r => (
                      <span key={r} className="text-xs px-2 py-0.5 rounded-full bg-blue-900 text-blue-300">{r}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${user.isActive ? 'bg-green-900 text-green-300' : 'bg-gray-700 text-gray-400'}`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
