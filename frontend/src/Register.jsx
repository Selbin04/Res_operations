import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from './AuthContext.jsx'
import './login.css'
import axios from 'axios'
import { API_URL } from './api.js'

const ROLES = [
  { value: 'Staff', label: 'Staff' },
  { value: 'Manager', label: 'Manager' },
  { value: 'Owner', label: 'Owner' },
  { value: 'Admin', label: 'Admin' },
]

const Register = () => {
  const { setUser, setRole } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const username = e.target.username.value.trim()
    const password = e.target.password.value
    const confirmPassword = e.target.confirmPassword.value
    const role = e.target.role.value

    if (password !== confirmPassword) {
      alert('Passwords do not match')
      return
    }

    if (password.length < 4) {
      alert('Password must be at least 4 characters')
      return
    }

    try {
      const res = await axios.post(`${API_URL}/api/users/register`, {
        username,
        password,
        role,
      })

      if (res.data.success) {
        setUser(res.data.user)
        setRole(res.data.user.role)
        navigate('/login')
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
            <span>Role</span>
            <select name="role" className="login-select" required defaultValue="">
              <option value="" disabled>
                Select your role
              </option>
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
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
