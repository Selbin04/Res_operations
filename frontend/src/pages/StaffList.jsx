import React, { useState, useEffect, useContext } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import './StaffList.css'
import { AuthContext } from '../AuthContext.jsx'
import { API_URL } from '../api.js'

const StaffList = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { role } = useContext(AuthContext)
  

  useEffect(() => {
    axios
      .get(`${API_URL}/api/users/staff-list`)
      .then((response) => {
        setUsers(response.data.users || [])
      })
      .catch((err) => {
        console.error('Error fetching staff list:', err)
        setError('Could not load staff list. Is the backend running?')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  let length = users.length
  if (role === "Manager") {
    length = users.filter((user) => user.role === "Staff").length
  } else if (role === "Owner" || role === "Admin") {
    length = users.filter((user) => user.role === "Manager" || user.role === "Staff" || user.role === "Admin").length
  }

  const handleReport = (user) => {
    // Wire this to a report page/API when ready
    console.log('Report staff:', user)
  }

  const handleMessage = (user) => {
    // Wire this to messaging when ready
    console.log('Message staff:', user)
  }

  const handleRemove = async (user) => {
    const confirmed = window.confirm(`Remove staff "${user.username}"?`)
    if (!confirmed) return

    try {
      await axios.delete(`${API_URL}/api/users/${user.id}`)
      setUsers((prev) => prev.filter((u) => u.id !== user.id))
    } catch (err) {
      console.error('Error removing staff:', err)
      alert(err.response?.data?.message || 'Failed to remove staff')
    }
  }

  return (
    <div className="stafflist-page">
      <div className="stafflist-atmosphere" aria-hidden="true" />

      <main className="stafflist-panel">
       
        <h1 className="stafflist-title">Staff list</h1>
        <p className="stafflist-subtitle">
          Registered floor staff and their assigned roles.
        </p>

        <div className="stafflist-meta">
          <span className="stafflist-meta-chip">
            {loading ? 'Loading…' : `${length} staff`}
          </span>
        </div>

        {error && <p className="stafflist-error">{error}</p>}

        {!loading && !error && users.length === 0 && (
          <p className="stafflist-empty">No staff accounts found.</p>
        )}

        {!loading && users.length > 0 && (
          <div className="stafflist-table-wrap">
            <table className="stafflist-table">
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Username</th>
                  <th scope="col">Role</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
              {users
  .filter((user) => {
    if (role === "Manager") {
      return user.role === "Staff";
    }

    if (role === "Owner" || role === "Admin") {
      return user.role === "Manager" || user.role === "Staff" || user.role === "Admin";
    }

    return true;

  }).map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.username}</td>
                    <td>
                      <span className="stafflist-role">{user.role}</span>
                    </td>
                    <td>
                      <div className="stafflist-actions">
                        <button
                          type="button"
                          className="stafflist-report-btn"
                          onClick={() => handleReport(user)}
                        >
                          Report
                        </button>
                        <button
                          type="button"
                          className="stafflist-message-btn"
                          onClick={() => handleMessage(user)}
                        >
                          Message
                        </button>
                        <button
                          type="button"
                          className="stafflist-remove-btn"
                          onClick={() => handleRemove(user)}
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="stafflist-footer">
          <Link to="/">Back to floor</Link>
        </p>
      </main>
    </div>
  )
}

export default StaffList
