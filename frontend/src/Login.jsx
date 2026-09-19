import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from './AuthContext.jsx'
import './login.css'

const Login = () => {
  const { setUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setUser(true)
    navigate('/')
  }

  return (
    <div className="login-page">
      <div className="login-atmosphere" aria-hidden="true" />
      <main className="login-panel">
      
        
        <p className="login-subtitle">
          Access the floor layout, orders, and live table updates.
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-field">
            <span>Username</span>
            <input type="text" name="username" placeholder="e.g. waiter01" required />
          </label>

          <label className="login-field">
            <span>Password</span>
            <input type="password" name="password" placeholder="Enter password" required />
          </label>

          <button className="login-submit" type="submit">
            Enter floor
          </button>
        </form>

        <p className="login-footer">
          New staff? <Link to="/register">Create an account</Link>
        </p>
      </main>
    </div>
  )
}

export default Login
