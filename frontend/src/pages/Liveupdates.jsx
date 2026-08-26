import React from 'react'
import { useParams } from 'react-router-dom'
import './Liveupdates.css'

const Liveupdates = ({ tableId: tableIdProp, chairId: chairIdProp }) => {
  const params = useParams()
  const tableId = tableIdProp ?? params.tableId
  const chairId = chairIdProp ?? params.chairId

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
          <>
            <p>Table: {tableId}</p>
            <div className='liveupdates-more'>
            <h3>Orderd items:{}</h3>
            <h3>Total price:{}</h3>
            <h3>Estimated time to finish:{}</h3>
            </div>
            
          </>
        ) : (
          <p>No table selected.</p>
        )}
      </div>

      {chairId && (
        <div className="liveupdates-more">
          <h3>Orderd items:{}</h3>
          <h3>Total price:{}</h3>
          <h3>Estimated time to finish:{}</h3>
        </div>
      )}
    </div>
  )
}

export default Liveupdates
