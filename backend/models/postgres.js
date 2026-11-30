import { Pool } from 'pg'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const envName = process.env.NODE_ENV && process.env.NODE_ENV !== 'prod'
  ? `.env.${process.env.NODE_ENV}`
  : '.env'

dotenv.config({ path: path.resolve(__dirname, '..', envName) })
dotenv.config({ path: path.resolve(__dirname, '..', '.env.dev') })

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Add it to backend/.env.dev')
}

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false },
})

export default pool
