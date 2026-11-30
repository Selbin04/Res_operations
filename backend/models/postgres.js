import { Pool } from 'pg'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

// Ensure .env is loaded even if this module is imported before config/
dotenv.config({ path: path.join(root, '.env') })
if (process.env.NODE_ENV && process.env.NODE_ENV !== 'prod') {
  dotenv.config({
    path: path.join(root, `.env.${process.env.NODE_ENV}`),
    override: true,
  })
}

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Add it to backend/.env')
}

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false },
})

export default pool
