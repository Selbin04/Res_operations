import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Tableset.css'
import table from './assets/table.png'
import chair from './assets/chair.png'

const Tableset = ({ tableId, x, y }) => {
  const navigate = useNavigate()

  const openTable = () => {
    navigate(`/table/${tableId}`)
  }

  const openChair = (chairId) => {
    navigate(`/chair/${tableId}/${chairId}`)
  }

  return (
    <div
      className="table-set"
      style={{
        left: x,
        top: y,
      }}
    >
      <img
        src={table}
        className="table"
        alt="table"
        onClick={openTable}
      />

      <img
        src={chair}
        className="chair chair-top"
        alt="chair"
        onClick={() => openChair(1)}
      />

      <img
        src={chair}
        className="chair chair-bottom"
        alt="chair"
        onClick={() => openChair(2)}
      />

      <img
        src={chair}
        className="chair chair-left"
        alt="chair"
        onClick={() => openChair(3)}
      />

      <img
        src={chair}
        className="chair chair-right"
        alt="chair"
        onClick={() => openChair(4)}
      />
    </div>
  )
}

export default Tableset
