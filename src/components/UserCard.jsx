import React from 'react'

export default function UserCard({ user }) {
  return (
    <article className="user-card" aria-label={`User ${user.name}`}>
      <div className="avatar" aria-hidden>{user.name.charAt(0)}</div>

      <div className="user-info">
        <div className="name-username">
          <div className="name">{user.name}</div>
          <div className="username"><small>@{user.username}</small></div>
        </div>

        <div className="meta">
          <div><strong>Email:</strong> <a href={`mailto:${user.email}`}>{user.email}</a></div>
          <div><strong>Company:</strong> {user.company?.name}</div>
          <div><strong>City:</strong> {user.address?.city}</div>
        </div>
      </div>
    </article>
  )
}
