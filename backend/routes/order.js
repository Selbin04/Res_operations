import { Router } from 'express'
import pool from '../models/postgres.js'

const ordersRoutes = Router()

ordersRoutes.post('/', async (req, res) => {
  try {
    const { item, quantity, totalPrice, tableId, chairId } = req.body

   
    const estimatedFinishTime = new Date(Date.now() + 20 * 60 * 1000)

    const order = await pool.query(
      `INSERT INTO orders
        (item, quantity, total_price, table_id, chair_id, estimated_finish_time, occupied)
       VALUES ($1, $2, $3, $4, $5, $6, true)
       RETURNING *`,
      [item, quantity, totalPrice, tableId, chairId, estimatedFinishTime]
    )

    res.json({ message: 'Order created successfully', order: order.rows[0] })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

ordersRoutes.get('/occupied-chairs', async (req, res) => {
  try {
    // Return every open order (not one row per chair), so multiple items on
    // the same chair all show up in live updates.
    const result = await pool.query(
      `SELECT
         id,
         table_id,
         chair_id,
         estimated_finish_time,
         item,
         quantity,
         total_price
       FROM orders
       WHERE occupied = true
         AND table_id IS NOT NULL
         AND chair_id IS NOT NULL
       ORDER BY table_id, chair_id, id ASC`
    )
    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to get occupied chairs' })
  }
})

export default ordersRoutes
