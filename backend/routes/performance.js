import { Router } from 'express'
import pool from '../models/postgres.js'

const performanceRoutes = Router()

/** Compare a day's order count to the overall daily average */
function performanceLabel(orderCount, avgOrdersPerDay) {
  if (!avgOrdersPerDay || avgOrdersPerDay <= 0) {
    return orderCount > 0 ? 'Normal' : '-'
  }
  const ratio = orderCount / avgOrdersPerDay
  if (ratio >= 1.2) return 'Strong'
  if (ratio >= 0.8) return 'Normal'
  return 'Slow'
}

performanceRoutes.get('/', async (req, res) => {
  try {
    const summaryResult = await pool.query(
      `SELECT
         COUNT(*)::int AS total_orders,
         COALESCE(SUM(total_price), 0)::float AS total_revenue,
         COUNT(DISTINCT order_date)::int AS active_days
       FROM orders`
    )

    const todayResult = await pool.query(
      `SELECT
         COUNT(*)::int AS orders_today,
         COALESCE(SUM(total_price), 0)::float AS revenue_today
       FROM orders
       WHERE order_date = CURRENT_DATE`
    )

    const yesterdayResult = await pool.query(
      `SELECT
         COUNT(*)::int AS orders_yesterday,
         COALESCE(SUM(total_price), 0)::float AS revenue_yesterday
       FROM orders
       WHERE order_date = CURRENT_DATE - INTERVAL '1 day'`
    )

    const peakDayResult = await pool.query(
      `SELECT
         TO_CHAR(order_date, 'YYYY-MM-DD') AS day,
         TRIM(TO_CHAR(order_date, 'Day')) AS day_name,
         COUNT(*)::int AS order_count
       FROM orders
       WHERE order_date IS NOT NULL
       GROUP BY order_date
       ORDER BY order_count DESC, order_date DESC
       LIMIT 1`
    )

    const peakTimeResult = await pool.query(
      `SELECT
         EXTRACT(HOUR FROM order_time)::int AS hour,
         COUNT(*)::int AS order_count
       FROM orders
       WHERE order_time IS NOT NULL
       GROUP BY EXTRACT(HOUR FROM order_time)
       ORDER BY order_count DESC, hour ASC
       LIMIT 1`
    )

    const summary = summaryResult.rows[0] || {}
    const today = todayResult.rows[0] || {}
    const yesterday = yesterdayResult.rows[0] || {}
    const peak = peakDayResult.rows[0]
    const peakHour = peakTimeResult.rows[0]

    const totalOrders = summary.total_orders ?? 0
    const totalRevenue = Number(summary.total_revenue ?? 0)
    const activeDays = summary.active_days ?? 0
    const avgOrdersPerDay = activeDays > 0 ? totalOrders / activeDays : 0

    const ordersToday = today.orders_today ?? 0
    const revenueToday = Number(today.revenue_today ?? 0)
    const ordersYesterday = yesterday.orders_yesterday ?? 0
    const revenueYesterday = Number(yesterday.revenue_yesterday ?? 0)

    const peakDay = peak ? `${peak.day_name} (${peak.day})` : '-'

    let peakTime = '-'
    if (peakHour && peakHour.hour != null) {
      const h = peakHour.hour
      const start = `${String(h).padStart(2, '0')}:00`
      const end = `${String((h + 1) % 24).padStart(2, '0')}:00`
      peakTime = `${start}–${end}`
    }

    const overallPerformance =
      activeDays > 0
        ? `${avgOrdersPerDay.toFixed(1)} orders/day avg`
        : '-'

    return res.status(200).json({
      success: true,
      totalOrders,
      totalRevenue,
      overallPerformance,
      peakDay,
      peakDayOrderCount: peak?.order_count ?? 0,
      peakTime,
      peakTimeOrderCount: peakHour?.order_count ?? 0,
      ordersToday,
      revenueToday,
      performanceToday: performanceLabel(ordersToday, avgOrdersPerDay),
      ordersYesterday,
      revenueYesterday,
      performanceYesterday: performanceLabel(ordersYesterday, avgOrdersPerDay),
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ success: false, message: error.message })
  }
})

export default performanceRoutes
