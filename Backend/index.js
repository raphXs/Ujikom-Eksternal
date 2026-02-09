const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())


const authRoutes = require('./routes/auth')
const leaveRoutes = require('./routes/leave')

app.use('/api/auth', authRoutes)
app.use('/api/leaves', leaveRoutes)


app.get('/', (req, res) => {
  res.send('Backend jalan')
})

// Simple module endpoint for frontend integration (port 3000 server)
app.get('/api/modules', (req, res) => {
  res.json({ module: 'NewModule', description: 'Accessible via /api/modules on port 3000' })
})


app.listen(3000, () => {
  console.log('Server running on port 3000')
})
