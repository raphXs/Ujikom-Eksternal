const express = require('express')
const router = express.Router()
const { db } = require('../config/db')
const { auth } = require('../middleware/auth')

// user ajukan cuti
router.post('/', auth(['user']), (req, res) => {
  const { start_date, end_date, reason } = req.body

  if (!start_date || !end_date || !reason) {
    return res.status(400).json({ message: 'Data cuti tidak lengkap' })
  }

  db.query(
    'INSERT INTO leaves (user_id, start_date, end_date, reason, status) VALUES (?,?,?,?,?)',
    [req.user.id, start_date, end_date, reason, 'pending'],
    (err) => {
      if (err) return res.status(500).json(err)
      res.json({ message: 'Leave submitted' })
    }
  )
})

// user lihat cuti sendiri
router.get('/my', auth(['user']), (req, res) => {
  db.query(
    'SELECT * FROM leaves WHERE user_id=?',
    [req.user.id],
    (err, data) => {
      if (err) return res.status(500).json(err)
      res.json(data)
    }
  )
})

// admin lihat semua
router.get('/', auth(['admin']), (req, res) => {
  db.query('SELECT * FROM leaves', (err, data) => {
    if (err) return res.status(500).json(err)
    res.json(data)
  })
})

// admin approve
router.put('/:id/approve', auth(['admin']), (req, res) => {
  db.query(
    "UPDATE leaves SET status='approved' WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err)
      res.json({ message: 'Leave approved' })
    }
  )
})

module.exports = router
