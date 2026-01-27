import express from 'express'
import { db } from '../config/db.js'
import { auth } from '../middleware/auth.js'
import bcrypt from 'bcrypt'

const router = express.Router()

// Admin get semua user 
router.get('/', auth(['admin']), (req, res) => {
  db.query(
    'SELECT id,name,email,role,basic_salary FROM users',
    (err, data) => res.json(data)
  )
})

// Admin tambah user
router.post('/', auth(['admin']), async (req, res) => {
  const { name, email, password, role, basic_salary } = req.body
  const hash = await bcrypt.hash(password, 10)

  db.query(
    'INSERT INTO users SET ?',
    { name, email, password: hash, role, basic_salary },
    () => res.json('User created')
  )
})

// Admin hapus user 
router.delete('/:id', auth(['admin']), (req, res) => {
  db.query(
    'DELETE FROM users WHERE id = ?',
    [req.params.id],
    () => res.json('User deleted')
  )
})

export default router
