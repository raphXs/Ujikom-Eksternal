const jwt = require('jsonwebtoken')

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader) {
    return res.status(401).json({ message: 'Token tidak ada' })
  }

  const token = authHeader.split(' ')[1]

  jwt.verify(token, 'secret', (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Token tidak valid' })
    }

    req.user = decoded
    next()
  })
}

const verifyAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Akses admin saja' })
  }
  next()
}

module.exports = { verifyToken, verifyAdmin }
