import React, { useState } from 'react'

export default function LeaveForm() {
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [reason, setReason] = useState('')

  const submit = async () => {
    await fetch('http://localhost:3000/api/leaves', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + localStorage.getItem('token')
      },
      body: JSON.stringify({
        start_date: start,
        end_date: end,
        reason
      })
    })

    alert('Cuti diajukan')
  }

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h2 className="font-bold mb-2">Ajukan Cuti</h2>

      <input type="date" className="border p-2 w-full mb-2" onChange={e => setStart(e.target.value)} />
      <input type="date" className="border p-2 w-full mb-2" onChange={e => setEnd(e.target.value)} />
      <input placeholder="Alasan" className="border p-2 w-full mb-2" onChange={e => setReason(e.target.value)} />

      <button onClick={submit} className="bg-blue-600 text-white px-4 py-2 rounded">
        Submit
      </button>
    </div>
  )
}
