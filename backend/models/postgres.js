import { Pool } from 'pg'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const nodeEnv = process.env.NODE_ENV || 'development'
const isProd = nodeEnv === 'prod' || nodeEnv === 'production'

dotenv.config({ path: path.join(root, '.env') })
if (!isProd) {
  dotenv.config({
    path: path.join(root, `.env.${nodeEnv}`),
    override: true,
  })
}

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Add it to backend/.env or Render env vars')
}

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false },
})

export default pool
