import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from './AuthContext.jsx'
import './login.css'
import axios from 'axios'
import { API_URL } from './api.js'

const Login = () => {
  const { setUser, setRole } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const username = e.target.username.value
    const password = e.target.password.value

    try {
      const res = await axios.post(`${API_URL}/api/users/login`, {
        username,
        password,
      })

      if (res.data.success) {
        setUser(res.data.user)
        setRole(res.data.user.role)
        navigate('/')
      } else {
        alert(res.data.message || 'Invalid username or password')
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed. Is the backend running?')
    }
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
