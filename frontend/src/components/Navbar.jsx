import React from 'react'

export default function Navbar({ title }) {
  const logout = () => {
    localStorage.clear()
    window.location.reload()
  }

  return (
    <div className="bg-blue-600 text-white px-6 py-4 flex justify-between">
      <h1 className="font-bold">{title}</h1>
      <button
        onClick={logout}
        className="bg-red-500 px-3 py-1 rounded"
      >
        Logout
      </button>
    </div>
  )
}
