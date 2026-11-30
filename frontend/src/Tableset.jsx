import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { API_URL } from './api.js'
import './Tableset.css'
import table from './assets/table.png'
import chair from './assets/chair.png'
import Liveupdates from './pages/Liveupdates.jsx'

const TABLE_MESSAGE = 'Click here to order one or more chairs'
const CHAIR_MESSAGE = 'Click here to order this chair only'
const OCCUPIED_MESSAGE = 'occupied'

const chairs = [
  { id: 1, className: 'chair-top' },
  { id: 2, className: 'chair-bottom' },
  { id: 3, className: 'chair-left' },
  { id: 4, className: 'chair-right' },
]

const Tableset = ({ tableId, liveView, onOccupiedClick }) => {
  const navigate = useNavigate()
  const [occupiedChairs, setOccupiedChairs] = useState([])

  const loadOccupied = () => {
    axios
      .get(`${API_URL}/api/orders/occupied-chairs`)
      .then((response) => {
        setOccupiedChairs(Array.isArray(response.data) ? response.data : [])
      })
      .catch((error) => {
        console.error(error)
      })
  }

  useEffect(() => {
    loadOccupied()
    const timer = setInterval(loadOccupied, 15 * 1000)
    return () => clearInterval(timer)
  }, [])

  const isOccupiedFromDb = (chairId) =>
    occupiedChairs.some(
      (row) =>
        String(row.table_id) === String(tableId) &&
        String(row.chair_id) === String(chairId)
    )

  const tableOccupied = chairs.every(({ id }) => isOccupiedFromDb(id))

  const panelOpen =
    liveView && String(liveView.tableId) === String(tableId)
  const panelChair = chairs.find(({ id }) => id === liveView?.chairId)
  const openLeft = String(tableId) === '7' || String(tableId) === '13'
  const panelClass = [
    'live-panel',
    panelChair ? `live-panel-${panelChair.className}` : 'live-panel-table',
    openLeft ? 'live-panel-left' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const liveOrders = panelOpen
    ? occupiedChairs.filter((row) => {
        if (String(row.table_id) !== String(liveView.tableId)) return false
        if (liveView.chairId == null) return true
        return String(row.chair_id) === String(liveView.chairId)
      })
    : []

  const openTable = () => {
    if (tableOccupied) {
      onOccupiedClick({ tableId, chairId: null })
      return
    }
    navigate(`/waiters/table/${tableId}`)
  }

  const openChair = (chairId) => {
    if (isOccupiedFromDb(chairId)) {
      onOccupiedClick({ tableId, chairId })
      return
    }
    navigate(`/waiters/chair/${tableId}/${chairId}`)
  }

  return (
    <div className={`table-set${panelOpen ? ' live-open' : ''}`}>
      <button
        type="button"
        className={`table-slot${tableOccupied ? ' occupied' : ''}`}
        aria-label={tableOccupied ? OCCUPIED_MESSAGE : TABLE_MESSAGE}
        onClick={openTable}
      >
        <img src={table} className="table" alt="" />
        <span className="hover-tooltip">
          {tableOccupied ? OCCUPIED_MESSAGE : TABLE_MESSAGE}
        </span>
      </button>

      {chairs.map(({ id, className }) => {
        const occupied = isOccupiedFromDb(id)
        return (
          <button
            key={id}
            type="button"
            className={`chair-slot ${className}${occupied ? ' occupied' : ''}`}
            aria-label={occupied ? OCCUPIED_MESSAGE : CHAIR_MESSAGE}
            onClick={() => openChair(id)}
          >
            <img src={chair} className="chair" alt="" />
            <span className="hover-tooltip">
              {occupied ? OCCUPIED_MESSAGE : CHAIR_MESSAGE}
            </span>
          </button>
        )
      })}

      {panelOpen && (
        <div className={panelClass} onClick={(e) => e.stopPropagation()}>
          <Liveupdates
            tableId={liveView.tableId}
            chairId={liveView.chairId}
            orders={liveOrders}
          />
        </div>
      )}
    </div>
  )
}

export default Tableset
