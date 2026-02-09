import React from 'react'
import { useEffect, useState } from 'react'
import api from '../Services/Api'

export default function AdminOvertimeTable() {
  const [data, setData] = useState([])

  useEffect(() => {
    api.get('/overtime').then(res => setData(res.data))
  }, [])

  const approve = async (id) => {
    await api.put(`/overtime/${id}/approve`)
    alert('Lembur approved')
    window.location.reload()
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="font-semibold mb-4">Approval Lembur</h2>

      <table className="w-full text-sm">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">User</th>
            <th className="p-2">Tanggal</th>
            <th className="p-2">Jam</th>
            <th className="p-2">Alasan</th>
            <th className="p-2">Status</th>
            <th className="p-2">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.map(o => (
            <tr key={o.id} className="border-t text-center">
              <td className="p-2">{o.user_id}</td>
              <td className="p-2">{o.date}</td>
              <td className="p-2">{o.hours} jam</td>
              <td className="p-2">{o.reason}</td>
              <td className="p-2">
                <span className={
                  o.status === 'approved'
                    ? 'text-green-600'
                    : 'text-yellow-600'
                }>
                  {o.status}
                </span>
              </td>
              <td className="p-2">
                {o.status === 'pending' && (
                  <button
                    onClick={() => approve(o.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded text-xs"
                  >
                    Approve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
