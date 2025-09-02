import React from 'react'
import UserList from './components/UserList'

export default function App() {
  return (
    <div className="app-root">
      <div className="card">
        <header className="card-header">
          <h1>User List</h1>
          <p className="muted">Fetched from jsonplaceholder.typicode.com — shows name, email, company & city.</p>
        </header>

        <main style={{ marginTop: 12 }}>
          <UserList />
        </main>
      </div>
    </div>
  )
}
