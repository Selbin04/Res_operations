import React, { useRef, useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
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
      showMessage('select any item', 'error')
      return
    }

    try {
      await pushOrder()
      resetFields()
      showMessage('order succesfull', 'success')
      navigate('/')
    } catch (error) {
      console.error('Error pushing order:', error)
      showMessage('order failed', 'error')
    }
  }

  const changeerror = (max) => (e) => {
    const value = Number(e.target.value)
    if (value > max) {
      showMessage('max value is 4', 'error')
      return
    }
    setSelectedChair(value)
  }

  if (chairId) {
    return (
      <div className='waiterspage-chair'>
        <h2>Chair order</h2>
        <p>Table: {tableId}</p>
        <p>Chair: {chairId}</p>
        <form className='waiterspage-chair-order' onSubmit={handleSubmit}>
          <label>Select items:</label>
          <select value={item} onChange={handleItemChange}>
            <option value=''>Select item</option>
            {items.map((row) => (
              <option key={row.id} value={row.item}>
                {row.item}
              </option>
            ))}
          </select>
          <label>Select quantity:</label>
          <input
            type='number'
            min='1'
            max='10'
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
          <label>Price:</label>
          <p>{totalPrice}</p>

          <div className='waiterspage-chair-order-actions'>
            <button type='submit' className='waiterspage-chair-order-button'>Add to order</button>
            <button type='button' className='waiterspage-chair-order-button' onClick={resetFields}>Cancel</button>
          </div>
          {message && (
            <p className={`waiterspage-chair-order-${messageType}`}>{message}</p>
          )}
        </form>
      </div>
    )
  }

  return (
    <div>
      <h2>Table order</h2>
      <p>Table: {tableId}</p>
      <form className='waiterspage-chair-order' onSubmit={handleSubmit}>
        <label>Select chair:</label>
        <input
          type='number'
          min='1'
          max='4'
          value={selectedChair}
          onChange={changeerror(4)}
        />
        <label>Select items:</label>
        <select value={item} onChange={handleItemChange}>
          <option value=''>Select item</option>
          {items.map((row) => (
            <option key={row.id} value={row.item}>
              {row.item}
            </option>
          ))}
        </select>
        <label>Select quantity:</label>
        <input
          type='number'
          min='1'
          max='10'
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
        <label>Price:</label>
        <p>{totalPrice}</p>

        <div className='waiterspage-chair-order-actions'>
          <button type='submit' className='waiterspage-chair-order-button'>Add to order</button>
          <button type='button' className='waiterspage-chair-order-button' onClick={resetFields}>Cancel</button>
        </div>
        {message && (
          <p className={`waiterspage-chair-order-${messageType}`}>{message}</p>
        )}
      </form>
    </div>
  )
}

export default Waiterspage
