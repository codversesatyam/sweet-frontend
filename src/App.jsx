import React, { useState } from 'react'
import { initialSweets } from './data'
import Login from './components/Login'
import SweetList from './components/SweetList'
import AdminPanel from './components/AdminPanel'

export default function App() {
  const [user, setUser] = useState(null)
  const [sweets, setSweets] = useState(initialSweets)

  if (!user) {
    return <Login onLogin={setUser} />
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>🍬 Sweet Shop Dashboard</h1>
      <SweetList sweets={sweets} setSweets={setSweets} />
      {user.role === "admin" && (
        <AdminPanel sweets={sweets} setSweets={setSweets} />
      )}
    </div>
  )
}
