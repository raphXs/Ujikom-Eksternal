import { useEffect, useState } from 'react'
import api from '../Services/Api'

export default function AdminLeaveTable() {
  const [data, setData] = useState([])

  useEffect(() => {
    api.get('/leaves').then(res => setData(res.data))
  }, [])

  const approve = async (id) => {
    await api.put(`/leaves/${id}/approve`)
    alert('Cuti approved')
    window.location.reload()
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="font-semibold mb-4">Approval Cuti</h2>

      <table className="w-full text-sm">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">User</th>
            <th className="p-2">Tanggal</th>
            <th className="p-2">Alasan</th>
            <th className="p-2">Status</th>
            <th className="p-2">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.map(l => (
            <tr key={l.id} className="border-t text-center">
              <td className="p-2">{l.user_id}</td>
              <td className="p-2">
                {l.start_date} - {l.end_date}
              </td>
              <td className="p-2">{l.reason}</td>
              <td className="p-2">
                <span className={
                  l.status === 'approved'
                    ? 'text-green-600'
                    : 'text-yellow-600'
                }>
                  {l.status}
                </span>
              </td>
              <td className="p-2">
                {l.status === 'pending' && (
                  <button
                    onClick={() => approve(l.id)}
                    className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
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
