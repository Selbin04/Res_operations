const PROD_API_URL = 'https://res-operations-backend.onrender.com'
const DEV_API_URL = 'http://localhost:3001'

// Vite replaces import.meta.env at build time.
// Production builds must never call localhost.
export const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? PROD_API_URL : DEV_API_URL)
