import React from 'react'
import { useEffect, useState } from 'react'
import api from '../Services/Api'

export default function LeaveTable() {
  const [data, setData] = useState([])

  useEffect(() => {
    api.get('/leaves/my').then(res => setData(res.data))
  }, [])
  

  return (
    <table className="w-full bg-white rounded shadow">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-2">Tanggal</th>
          <th className="p-2">Alasan</th>
          <th className="p-2">Status</th>
        </tr>
      </thead>
      <tbody>
        {data.map(l => (
          <tr key={l.id} className="text-center border-t">
            <td className="p-2">{l.start_date} - {l.end_date}</td>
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
          </tr>
        ))}
      </tbody>
    </table>
  )
}
