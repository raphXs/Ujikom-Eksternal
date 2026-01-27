const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const db = require('../config/db')

const router = express.Router()

router.post('/login', (req, res) => {
  const { email, password } = req.body

  db.query(
    'SELECT * FROM users WHERE email = ?',
    [email],
    async (err, data) => {
      if (err) return res.status(500).json({ message: 'DB error' })
      if (data.length === 0)
        return res.status(404).json({ message: 'User not found' })

      const isValid = await bcrypt.compare(password, data[0].password)
      if (!isValid)
        return res.status(401).json({ message: 'Wrong password' })

      const token = jwt.sign(
        { id: data[0].id, role: data[0].role },
        'secret',
        { expiresIn: '1d' }
      )

      res.json({
        message: 'Login berhasil',
        token,
        user: {
          id: data[0].id,
          name: data[0].name,
          role: data[0].role
        }
      })
    }
  )
})

module.exports = router
