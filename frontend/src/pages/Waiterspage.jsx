import React, { useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import './Waiterspage.css'
import { useOccupied } from '../OccupiedContext.jsx'

const Waiterspage = () => {
  const { tableId, chairId } = useParams()
  const { occupyChair } = useOccupied()
  const [item, setItem] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [selectedChair, setSelectedChair] = useState(1)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const messageTimer = useRef(null)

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
    const selectedItem = e.target.value
    setItem(selectedItem)
    console.log(selectedItem)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!item) {
      showMessage('select any item', 'error')
      return
    }
    console.log({ item, quantity })
    resetFields()
    occupyChair(tableId, chairId || selectedChair)
    showMessage('order succesfull', 'success')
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
            <option value='Tea'>Tea</option>
            <option value='coffee'>Coffee</option>
            <option value='porotta'>Porotta</option>
            <option value='biriyani'>Biriyani</option>
            <option value='noodles'>Noodles</option>
            <option value='salad'>Salad</option>
            <option value='dessert'>Dessert</option>
            <option value='juice'>Juice</option>
            <option value='water'>Water</option>
            <option value='soft drink'>Soft drink</option>
          </select>
          <label>Select quantity:</label>
          <input
            type='number'
            min='1'
            max='10'
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
         
         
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
            <option value='Tea'>Tea</option>
            <option value='coffee'>Coffee</option>
            <option value='porotta'>Porotta</option>
            <option value='biriyani'>Biriyani</option>
            <option value='noodles'>Noodles</option>
            <option value='salad'>Salad</option>
            <option value='dessert'>Dessert</option>
            <option value='juice'>Juice</option>
            <option value='water'>Water</option>
            <option value='soft drink'>Soft drink</option>
          </select>
          <label>Select quantity:</label>
          <input
            type='number'
            min='1'
            max='10'
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
         
         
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
