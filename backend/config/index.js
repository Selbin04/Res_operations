import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const nodeEnv = process.env.NODE_ENV || 'development'
const isProd = nodeEnv === 'prod' || nodeEnv === 'production'

// Always try .env first (local). On Render, dashboard env vars already exist.
dotenv.config({ path: path.join(root, '.env') })

// Optional local overrides (e.g. .env.dev) — never override real production env
if (!isProd) {
  dotenv.config({
    path: path.join(root, `.env.${nodeEnv}`),
    override: true,
  })
  console.log(`Loaded .env and .env.${nodeEnv}`)
  console.log(`NODE_ENV: ${nodeEnv}`)
} else {
  console.log(`Running in production (NODE_ENV=${nodeEnv})`)
}

// Render injects PORT; local/dev falls back to 3001
export const PORT = process.env.PORT || 3001
export const DATABASE_URL = process.env.DATABASE_URL
