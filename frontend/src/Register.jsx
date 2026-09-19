import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from './AuthContext.jsx'
import './login.css'
import axios from 'axios'

const Register = () => {
  const { setUser } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const username = e.target.username.value.trim()
    const password = e.target.password.value
    const confirmPassword = e.target.confirmPassword.value

    if (password !== confirmPassword) {
      alert('Passwords do not match')
      return
    }

    if (password.length < 4) {
      alert('Password must be at least 4 characters')
      return
    }

    try {
      const res = await axios.post('http://localhost:3001/api/users/register', {
        username,
        password,
      })

      if (res.data.success) {
        setUser(res.data.user)
        navigate('/')
      } else {
        alert(res.data.message || 'Register failed')
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Register failed. Is the backend running?')
    }
  }

  return (
    <div className="login-page">
      <div className="login-atmosphere" aria-hidden="true" />
      <main className="login-panel">
        <p className="login-brand">Res Operations</p>
        <h1 className="login-title">Create staff account</h1>
        <p className="login-subtitle">
          Register to manage tables, place orders, and view live updates.
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-field">
            <span>Username</span>
            <input
              type="text"
              name="username"
              placeholder="e.g. waiter01"
              required
              minLength={3}
            />
          </label>

          <label className="login-field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              required
              minLength={4}
            />
          </label>

          <label className="login-field">
            <span>Confirm password</span>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Repeat password"
              required
              minLength={4}
            />
          </label>

          <button className="login-submit" type="submit">
            Create account
          </button>
        </form>

        <p className="login-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </main>
    </div>
  )
}

export default Register
