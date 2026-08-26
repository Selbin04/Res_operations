import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Tableset.css'
import table from './assets/table.png'
import chair from './assets/chair.png'
import { useOccupied } from './OccupiedContext.jsx'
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
  const { isChairOccupied } = useOccupied()
  const tableOccupied = chairs.every(({ id }) => isChairOccupied(tableId, id))
  const panelOpen =
    liveView &&
    String(liveView.tableId) === String(tableId)
  const panelChair = chairs.find(({ id }) => id === liveView?.chairId)
  const panelClass = panelChair
    ? `live-panel live-panel-${panelChair.className}`
    : 'live-panel live-panel-table'

  const openTable = () => {
    if (tableOccupied) {
      onOccupiedClick({ tableId, chairId: null })
      return
    }
    navigate(`/waiters/table/${tableId}`)
  }

  const openChair = (chairId) => {
    if (isChairOccupied(tableId, chairId)) {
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
        const occupied = isChairOccupied(tableId, id)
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
        <div
          className={panelClass}
          onClick={(e) => e.stopPropagation()}
        >
          <Liveupdates tableId={liveView.tableId} chairId={liveView.chairId} />
        </div>
      )}
    </div>
  )
}

export default Tableset
