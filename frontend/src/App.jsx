import React from 'react'
import Login from './pages/Login'
import DashboardUser from './pages/DashboardUser'
import DashboardAdmin from './pages/DashboardAdmin'


function App() {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')

  if (!token || !role) return <Login />
  if (role === 'admin') return <DashboardAdmin />
  return <DashboardUser />
}

export default App