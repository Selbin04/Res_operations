import { Router } from 'express'
import itemsRoutes from './items.js'
import ordersRoutes from './order.js'
import usersRoutes from './users.js'
import performanceRoutes from './performance.js'
import pool from '../models/postgres.js'

const router = Router()

router.use('/items', itemsRoutes)
router.use('/orders', ordersRoutes)
router.use('/users', usersRoutes)
router.use('/performance', performanceRoutes)

// Free chairs after estimated finish + 5 minutes (check every 60s)
setInterval(async () => {
  try {
    await pool.query(`
      UPDATE orders
      SET occupied = false
      WHERE occupied = true
        AND estimated_finish_time IS NOT NULL
        AND estimated_finish_time + INTERVAL '5 minutes' <= NOW()
    `)
  } catch (error) {
    console.error('Failed to free expired orders:', error.message)
  }
}, 60 * 1000)

export default router
