import React from 'react'

export default function DashboardAdmin() {
  return (
    <div className="min-h-screen bg-gray-100">
    
      <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between">
        <h1 className="font-bold text-lg">Dashboard Admin</h1>
        <button
          onClick={() => {
            localStorage.clear()
            window.location.reload()
          }}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Logout
        </button>
      </nav>

     
      <div className="p-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-4">Pengajuan Cuti Masuk</h2>

          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Nama</th>
                <th className="text-left">Tanggal</th>
                <th className="text-left">Alasan</th>
                <th className="text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-2"></td>
                <td></td>
                <td></td>
                <td className="space-x-2">
                  <button className="bg-green-500 text-white px-2 py-1 rounded">
                    Approve
                  </button>
                  <button className="bg-red-500 text-white px-2 py-1 rounded">
                    Reject
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
