import React, { useRef, useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import './Waiterspage.css'
import axios from 'axios'

const Waiterspage = () => {
  const { tableId, chairId } = useParams()
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [item, setItem] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [selectedChair, setSelectedChair] = useState(1)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const messageTimer = useRef(null)

  const isChairOrder = Boolean(chairId)

  useEffect(() => {
    axios
      .get('http://localhost:3001/api/items')
      .then((response) => {
        setItems(response.data)
      })
      .catch((error) => {
        console.error('Error fetching items:', error)
      })
  }, [])

  const selectedRow = items.find((row) => row.item === item)
  const unitPrice = Number(selectedRow?.price ?? 0)
  const totalPrice = item ? unitPrice * quantity : 0

  const pushOrder = () =>
    axios.post('http://localhost:3001/api/orders', {
      tableId,
      chairId: chairId || selectedChair,
      item,
      quantity,
      totalPrice,
    })

  const resetFields = () => {
    setItem('')
    setQuantity(1)
    setSelectedChair(1)
  }

  const showMessage = (text, type) => {
    setMessage(text)
    setMessageType(type)
    if (messageTimer.current) {
      clearTimeout(messageTimer.current)
    }
    messageTimer.current = setTimeout(() => {
      setMessage('')
      setMessageType('')
    }, 3000)
  }

  const handleItemChange = (e) => {
    setItem(e.target.value)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!item) {
      showMessage('Select an item first', 'error')
      return
    }

    try {
      await pushOrder()
      resetFields()
      showMessage('Order successful', 'success')
      if (tableId && chairId) {
      navigate('/')
    }else{
      //navigate(`/tableset/${tableId}`)
    }
    } catch (error) {
      console.error('Error pushing order:', error)
      showMessage('Order failed', 'error')
    }
  }

  const changeerror = (max) => (e) => {
    const value = Number(e.target.value)
    if (value > max) {
      showMessage('Max chair is 4', 'error')
      return
    }
    setSelectedChair(value)
  }

  return (
    <div className="waiters-page">
      <div className="waiters-atmosphere" aria-hidden="true" />

      <main className="waiters-panel">
        
        <h1 className="waiters-title">
          {isChairOrder ? 'Chair order' : 'Table order'}
        </h1>
        <p className="waiters-subtitle">
          {isChairOrder
            ? 'Add items for this seat and send them to the kitchen.'
            : 'Pick a chair at this table, then build the order.'}
        </p>

        <div className="waiters-meta">
          <span className="waiters-meta-chip">Table {tableId}</span>
          {isChairOrder && (
            <span className="waiters-meta-chip">Chair {chairId}</span>
          )}
        </div>

        <form className="waiters-form" onSubmit={handleSubmit}>
          {!isChairOrder && (
            <label className="waiters-field">
              <span>Chair</span>
              <input
                type="number"
                min="1"
                max="4"
                value={selectedChair}
                onChange={changeerror(4)}
                required
              />
            </label>
          )}

          <label className="waiters-field">
            <span>Item</span>
            <select
              className="waiters-select"
              value={item}
              onChange={handleItemChange}
              required
            >
              <option value="">Select item</option>
              {items.map((row) => (
                <option key={row.id} value={row.item}>
                  {row.item}
                </option>
              ))}
            </select>
          </label>

          <label className="waiters-field">
            <span>Quantity</span>
            <input
              type="number"
              min="1"
              max="10"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              required
            />
          </label>

          <div className="waiters-price">
            <span>Total</span>
            <strong>₹{totalPrice}</strong>
          </div>

          <div className="waiters-actions">
            <button type="submit" className="waiters-submit">
              Add to order
            </button>
            <button
              type="button"
              className="waiters-cancel"
              onClick={resetFields}
            >
              Clear
            </button>
          </div>

          {message && (
            <p className={`waiters-message waiters-message-${messageType}`}>
              {message}
            </p>
          )}
        </form>

        <p className="waiters-footer">
          <Link to="/">Back to floor</Link>
        </p>
      </main>
    </div>
  )
}

export default Waiterspage
