import React, { useState, useContext } from 'react'
import Tableset from './Tableset.jsx'
import './Home.css'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from './AuthContext.jsx'
const Home = () => {
  const navigate = useNavigate()
  const { role } = useContext(AuthContext)
  const rows = [
    [1, 2, 3, 4, 5, 7],
    [8, 9, 10, 11, 12, 13],
  ]
  const [liveView, setLiveView] = useState(null)
  const handlePerformance = () => {
    navigate('/performance')
  }
  const handleStaffList = () => {
    navigate('/staff-list')
  }

  return (
    <div className='home-layout'>
      {liveView && (
        <button
          type='button'
          className='live-backdrop'
          aria-label='Close live updates'
          onClick={() => setLiveView(null)}
        />
      )}
      <div className='floor'>
        <h3>Restaurant Hall Layout</h3>
        
        {(role === 'Owner' || role === 'Manager') && (
          <div className='home-actions'>
            <button className='performance-button' onClick={handlePerformance}>
              Performance
            </button>
            <button className='staff-list-button' onClick={handleStaffList}>
              Staff List
            </button>
          </div>
        )}
        {rows.map((rowIds, rowIndex) => (
          <div className='floor-row' key={rowIndex}>
            {rowIds.map((tableId) => (
              <div className='floor-cell' key={tableId}>
                <h3>Table :{tableId}</h3>
                <Tableset
                  tableId={tableId}
                  liveView={liveView}
                  onOccupiedClick={setLiveView}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
