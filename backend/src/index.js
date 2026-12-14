
require('dotenv').config()

const express = require('express')
const cors = require('cors')

const dashboardRoutes = require('./routes/dashboardRoutes')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'TobaStat Backend is running'
  })
})

app.use('/api/dashboard', dashboardRoutes)

app.listen(PORT, () => {
  console.log(`TobaStat Backend berjalan di port ${PORT}`)
})
