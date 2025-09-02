import React, { useEffect, useState } from 'react'
import UserCard from './UserCard'

export default function UserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const signal = controller.signal

    async function fetchUsers() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users', { signal })
        if (!res.ok) throw new Error(`API error: ${res.status}`)
        const data = await res.json()
        setUsers(data)
      } catch (err) {
        if (err.name === 'AbortError') {
          // fetch aborted — do nothing
        } else {
          setError(err.message || 'Failed to fetch users')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()

    // cleanup on unmount
    return () => controller.abort()
  }, [])

  if (loading) return <div className="center muted">Loading users…</div>
  if (error) return <div className="center error">Error: {error}</div>
  if (!users.length) return <div className="center muted">No users found.</div>

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {users.map(user => <UserCard key={user.id} user={user} />)}
    </div>
  )
}
