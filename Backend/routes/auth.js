const express = require('express')
const router = express.Router()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const db = require('../config/db')

router.post('/login', (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email & password wajib' })
  }

  const sql = 'SELECT * FROM users WHERE email = ?'
  db.query(sql, [email], async (err, result) => {
    if (err) return res.status(500).json(err)
    if (result.length === 0) {
      return res.status(401).json({ message: 'Email tidak ditemukan' })
    }

    const user = result[0]

    // 🔥 VALIDASI PASSWORD (INI YANG KEMARIN HILANG)
    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      return res.status(401).json({ message: 'Password salah' })
    }

    // 🔐 TOKEN
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      'secret',
      { expiresIn: '1d' }
    )

    res.json({
      token,
      role: user.role
    })
  })
})

module.exports = router
