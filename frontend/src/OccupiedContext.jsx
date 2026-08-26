import { createContext, useContext, useState } from 'react'

const OccupiedContext = createContext(null)

export function OccupiedProvider({ children }) {
  const [occupied, setOccupied] = useState({})

  const occupyChair = (tableId, chairId) => {
    setOccupied((prev) => ({
      ...prev,
      [`${tableId}-${chairId}`]: true,
    }))
  }

  const isChairOccupied = (tableId, chairId) =>
    Boolean(occupied[`${tableId}-${chairId}`])

  return (
    <OccupiedContext.Provider value={{ occupied, occupyChair, isChairOccupied }}>
      {children}
    </OccupiedContext.Provider>
  )
}

export function useOccupied() {
  const context = useContext(OccupiedContext)
  if (!context) {
    throw new Error('useOccupied must be used within OccupiedProvider')
  }
  return context
}
