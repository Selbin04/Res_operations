import React from 'react'
import Tableset from './Tableset.jsx'
import './Home.css'

const Home = () => {
  const rows = [
    [1, 2, 3, 4, 5, 7],
    [8, 9, 10, 11, 12, 13],
  ]

  return (
    <div className='floor'>
        <h3>Restaurant Hall Layout</h3>
      {rows.map((rowIds, rowIndex) => (
        <div className='floor-row' key={rowIndex}>
          {rowIds.map((tableId) => (
            <div className='floor-cell' key={tableId}>
              <h3>Table :{tableId}</h3>
              <Tableset tableId={tableId} />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default Home
