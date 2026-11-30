import express from 'express'
import { PORT } from './config/index.js'
import router from './routes/routes.js'
import cors from 'cors'

const app = express()

const defaultOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:3000',
]

const corsOrigins = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(',').map((o) => o.trim()).filter(Boolean)
  : defaultOrigins

app.use(
  cors({
    origin: corsOrigins,
  })
)
app.use(express.json())

app.use('/api', router)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
