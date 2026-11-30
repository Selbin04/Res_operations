import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

// Always load secrets from .env first
dotenv.config({ path: path.join(root, '.env') })

// Optional environment-specific overrides (e.g. .env.dev)
if (process.env.NODE_ENV && process.env.NODE_ENV !== 'prod') {
  dotenv.config({
    path: path.join(root, `.env.${process.env.NODE_ENV}`),
    override: true,
  })
  console.log(`Loaded .env and .env.${process.env.NODE_ENV}`)
  console.log(`NODE_ENV: ${process.env.NODE_ENV}`)
} else {
  console.log('Loaded .env')
}

export const PORT = process.env.PORT
export const DATABASE_URL = process.env.DATABASE_URL
