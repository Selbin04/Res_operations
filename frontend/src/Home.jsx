import React, { useState, useContext } from 'react'
import Tableset from './Tableset.jsx'
import './Home.css'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from './AuthContext.jsx'
const Home = () => {
  const navigate = useNavigate()
  const { role, setUser, setRole } = useContext(AuthContext)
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
  const handleLogout = () => {
    setUser(null)
    setRole(null)
    navigate('/login')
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
        <div className='floor-header'>
          <div className='floor-heading'>
            <h3>Restaurant Hall Layout</h3>
            <h3>You: {role}</h3>
          </div>

          <div className='home-actions'>
            {(role === 'Owner' || role === 'Manager' || role === 'Admin') ? (
              <>
                <button className='performance-button' onClick={handlePerformance}>
                  Performance
                </button>
                <button className='staff-list-button' onClick={handleStaffList}>
                  Staff List
                </button>
              </>
            ) : (
              <button type="button" className="message-button">
                Message
              </button>
            )}
            <button
              type='button'
              className='logout-button'
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>

        <div className="hall-outline" aria-label="Restaurant hall with entrance">
          <span className="hall-entrance" aria-hidden="true">
            Entrance
          </span>
          {rows.map((rowIds, rowIndex) => (
            <div className="floor-row" key={rowIndex}>
              {rowIds.map((tableId) => (
                <div className="floor-cell" key={tableId}>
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
    </div>
  )
}

export default Home
