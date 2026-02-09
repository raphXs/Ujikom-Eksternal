import React from 'react'

export default function DashboardUser() {
  return (
    <div className="min-h-screen bg-gray-100">
   
      <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between">
        <h1 className="font-bold text-lg">Dashboard User</h1>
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
        <div className="grid md:grid-cols-2 gap-6">
          {/* form */}
          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-4">Ajukan Cuti</h2>

            <input className="border w-full mb-2 p-2" placeholder="Tanggal Mulai" type="date" />
            <input className="border w-full mb-2 p-2" placeholder="Tanggal Selesai" type="date" />
            <textarea className="border w-full mb-4 p-2" placeholder="Alasan cuti" />

            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Kirim
            </button>
          </div>

          {/* history */}
          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-4">Riwayat Cuti</h2>

            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Tanggal</th>
                  <th className="text-left">Status</th>
                </tr>
              </thead>
            
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
