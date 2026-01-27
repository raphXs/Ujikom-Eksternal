const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())


const authRoutes = require('./routes/auth')
const leaveRoutes = require('./routes/leaves')

app.use('/api/auth', authRoutes)
app.use('/api/leaves', leaveRoutes)


app.get('/', (req, res) => {
  res.send('Backend Payroll Jalan 🚀')
})


app.listen(3000, () => {
  console.log('Server running on port 3000')
})
