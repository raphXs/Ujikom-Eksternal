import express from 'express'
import { db } from '../config/db.js'
import { auth } from '../middleware/auth.js'

const router = express.Router()

// User ajukan lembur
router.post('/', auth(['user']), (req, res) => {
  const { date, hours } = req.body

  db.query(
    'INSERT INTO overtimes SET ?',
    {
      user_id: req.user.id,
      date,
      hours,
      status: 'pending'
    },
    () => res.json('Overtime submitted')
  )
})

// Admin approve lembur user
router.put('/:id/approve', auth(['admin']), (req, res) => {
  db.query(
    "UPDATE overtimes SET status='approved' WHERE id=?",
    [req.params.id],
    () => res.json('Overtime approved')
  )
})

export default router
