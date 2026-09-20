import React, { useState } from 'react'
import './Performance.css'

const Performance = () => {
  const [totalOrders] = useState(0)
  const [peakDay] = useState('-')
  const [peakTime] = useState('-')
  const [totalRevenue] = useState(0)
  const [overallPerformance] = useState('-')
  const [ordersToday] = useState(0)
  const [revenueToday] = useState(0)
  const [performanceToday] = useState('-')
  const [ordersYesterday] = useState(0)
  const [revenueYesterday] = useState(0)
  const [performanceYesterday] = useState('-')

  return (
    <div className="performance-page">
      <h2>Peak day and time prediction by analysing the all datas up to now</h2>
      <div className="performance-container">
        <div className="performance-item">
          <h3>Total orders up to now: {totalOrders}</h3>
          <h3>Peak day: {peakDay}</h3>
          <p>The peak day is the day with the most orders</p>

          <h3>Peak time: {peakTime}</h3>
          <p>The peak time is the time with the most orders</p>
          <h3>Total revenue up to now: {totalRevenue}</h3>
          <h3>Overall performance: {overallPerformance}</h3>
          <h3>Orders today: {ordersToday}</h3>
          <h3>Revenue today: {revenueToday}</h3>
          <h3>Performance today: {performanceToday}</h3>
          <h3>Orders yesterday: {ordersYesterday}</h3>
          <h3>Revenue yesterday: {revenueYesterday}</h3>
          <h3>Performance yesterday: {performanceYesterday}</h3>
        </div>
      </div>
    </div>
  )
}

export default Performance
