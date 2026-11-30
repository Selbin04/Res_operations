import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import './Liveupdates.css'
import { API_URL } from '../api.js'

const formatFinishTime = (value) => {
  if (!value) return '-'
  return new Date(value).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}

const Liveupdates = ({
  tableId: tableIdProp,
  chairId: chairIdProp,
  orders: ordersProp,
}) => {
  const params = useParams()
  const tableId = tableIdProp ?? params.tableId
  const chairId = chairIdProp ?? params.chairId
  const [orders, setOrders] = useState(ordersProp ?? [])

  useEffect(() => {
    if (ordersProp) {
      setOrders(ordersProp)
      return
    }

    if (!tableId) return

    axios
      .get(`${API_URL}/api/orders/occupied-chairs`)
      .then((response) => {
        const rows = Array.isArray(response.data) ? response.data : []
        const matched = rows.filter((row) => {
          if (String(row.table_id) !== String(tableId)) return false
          if (chairId == null || chairId === '') return true
          return String(row.chair_id) === String(chairId)
        })
        setOrders(matched)
      })
      .catch((error) => {
        console.error(error)
      })
  }, [tableId, chairId, ordersProp])

  const totalPrice = orders.reduce(
    (sum, row) => sum + Number(row.total_price ?? 0),
    0
  )
  const itemNames = orders
    .map((row) => {
      if (!row.item) return null
      return `${row.item}(${row.quantity ?? 1})`
    })
    .filter(Boolean)
    .join(', ')
  const finishTimes = orders
    .map((row) => formatFinishTime(row.estimated_finish_time))
    .join(', ')

  return (
    <div className="liveupdates">
      <div className="liveupdates-top">
        <h2>Live updates</h2>
        {chairId ? (
          <>
            <p>Table: {tableId}</p>
            <p>Chair: {chairId}</p>
          </>
        ) : tableId ? (
          <p>Table: {tableId}</p>
        ) : (
          <p>No table selected.</p>
        )}
      </div>

      {(tableId || chairId) && (
        <div className="liveupdates-more">
          <h3>Orderd items: {itemNames || '-'}</h3>
          <h3>Total price: {orders.length ? totalPrice : '-'}</h3>
          <h3>Estimated time to finish: {orders.length ? finishTimes : '-'}</h3>
        </div>
      )}
    </div>
  )
}

export default Liveupdates
