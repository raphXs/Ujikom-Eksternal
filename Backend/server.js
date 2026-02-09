import express from 'express'
import cors from 'cors'

import authRoutes from './routes/auth.js'
import userRoutes from './routes/user.js'
import leaveRoutes from './routes/leave.js'
import overtimeRoutes from './routes/overtime.js'
import salaryRoutes from './routes/salary.js'
import moduleRoutes from './routes/module.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/users', userRoutes)
app.use('/leaves', leaveRoutes)
app.use('/overtimes', overtimeRoutes)
app.use('/salaries', salaryRoutes)
app.use('/modules', moduleRoutes)

app.listen(5000, () => {
  console.log('Server running on port 5000')
})
