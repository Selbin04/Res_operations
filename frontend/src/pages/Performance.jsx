import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './Performance.css'
import { API_URL } from '../api.js'

const formatMoney = (value) => `₹${Number(value || 0).toFixed(2)}`

const Performance = () => {
  const [totalOrders, setTotalOrders] = useState(0)
  const [peakDay, setPeakDay] = useState('-')
  const [peakDayOrderCount, setPeakDayOrderCount] = useState(0)
  const [peakTime, setPeakTime] = useState('-')
  const [peakTimeOrderCount, setPeakTimeOrderCount] = useState(0)
  const [totalRevenue, setTotalRevenue] = useState(0)
  const [overallPerformance, setOverallPerformance] = useState('-')
  const [ordersToday, setOrdersToday] = useState(0)
  const [revenueToday, setRevenueToday] = useState(0)
  const [performanceToday, setPerformanceToday] = useState('-')
  const [ordersYesterday, setOrdersYesterday] = useState(0)
  const [revenueYesterday, setRevenueYesterday] = useState(0)
  const [performanceYesterday, setPerformanceYesterday] = useState('-')

  useEffect(() => {
    axios
      .get(`${API_URL}/api/performance`)
      .then((res) => {
        if (!res.data.success) return
        const d = res.data
        setTotalOrders(d.totalOrders ?? 0)
        setPeakDay(d.peakDay || '-')
        setPeakDayOrderCount(d.peakDayOrderCount || 0)
        setPeakTime(d.peakTime || '-')
        setPeakTimeOrderCount(d.peakTimeOrderCount || 0)
        setTotalRevenue(d.totalRevenue ?? 0)
        setOverallPerformance(d.overallPerformance || '-')
        setOrdersToday(d.ordersToday ?? 0)
        setRevenueToday(d.revenueToday ?? 0)
        setPerformanceToday(d.performanceToday || '-')
        setOrdersYesterday(d.ordersYesterday ?? 0)
        setRevenueYesterday(d.revenueYesterday ?? 0)
        setPerformanceYesterday(d.performanceYesterday || '-')
      })
      .catch((err) => {
        console.error('Failed to load performance:', err)
      })
  }, [])

  return (
    <div className="performance-page">
      <h2>Peak day and time prediction by analysing the all datas up to now</h2>
      <div className="performance-container">
        <div className="performance-item">
          <h3>Total orders up to now: {totalOrders}</h3>
          <h3>Peak day: {peakDay}</h3>
          <p>
            The peak day is the day with the most orders
            {peakDayOrderCount > 0 ? ` (${peakDayOrderCount} orders)` : ''}
          </p>

          <h3>Peak time: {peakTime}</h3>
          <p>
            The peak time is the hour with the most orders
            {peakTimeOrderCount > 0 ? ` (${peakTimeOrderCount} orders)` : ''}
          </p>
          <h3>Total revenue up to now: {formatMoney(totalRevenue)}</h3>
          <h3>Overall performance: {overallPerformance}</h3>
          <h3>Orders today: {ordersToday}</h3>
          <h3>Revenue today: {formatMoney(revenueToday)}</h3>
          <h3>Performance today: {performanceToday}</h3>
          <h3>Orders yesterday: {ordersYesterday}</h3>
          <h3>Revenue yesterday: {formatMoney(revenueYesterday)}</h3>
          <h3>Performance yesterday: {performanceYesterday}</h3>
        </div>
      </div>
    </div>
  )
}

export default Performance
