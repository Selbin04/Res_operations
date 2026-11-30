import { Router } from 'express'
import argon2 from 'argon2'
import pool from '../models/postgres.js'

const usersRoutes = Router()

const ALLOWED_ROLES = ['Staff', 'Manager', 'Owner', 'Admin']

usersRoutes.get('/staff-list', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, username, role FROM users WHERE role = $1 OR role = $2 OR role = $3',
      ['Staff', 'Manager', 'Admin']
    )
    return res.status(200).json({ success: true, users: result.rows })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ success: false, message: error.message })
  }
})

// Login: find user and check password (do NOT insert here)
usersRoutes.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password required' })
    }

    const result = await pool.query(
      `SELECT id, username, password_hash, role FROM users WHERE username = $1`,
      [username]
    )

    const user = result.rows[0]
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' })
    }

    // Old rows may store plain text — argon2 hashes always start with "$"
    if (!user.password_hash || !String(user.password_hash).startsWith('$')) {
      return res.status(401).json({
        success: false,
        message:
          'This account has an old password. Register a new account (or delete this user in the DB) and try again.',
      })
    }

    const isValid = await argon2.verify(user.password_hash, password)
    if (!isValid) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' })
    }

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user: { id: user.id, username: user.username, role: user.role },
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ success: false, message: error.message })
  }
})

usersRoutes.post('/register', async (req, res) => {
  try {
    const { username, password, role } = req.body

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password required' })
    }

    if (!role || !ALLOWED_ROLES.includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Valid role required (Staff, Manager, Owner, Admin)',
      })
    }

    const passwordHash = await argon2.hash(password)
    const result = await pool.query(
      `INSERT INTO users (username, password_hash, role)
       VALUES ($1, $2, $3)
       RETURNING id, username, role`,
      [username, passwordHash, role]
    )

    return res.status(201).json({
      success: true,
      message: 'Register successful',
      user: result.rows[0],
    })
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ success: false, message: 'Username already exists' })
    }
    console.error(error)
    return res.status(500).json({ success: false, message: error.message })
  }
})

// Keep parameterized delete AFTER static paths like /login and /register
usersRoutes.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params
    const result = await pool.query(
      `DELETE FROM users
       WHERE id = $1 AND role IN ('Staff', 'Manager')
       RETURNING id, username, role`,
      [id]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }

    return res.status(200).json({
      success: true,
      message: 'User removed',
      user: result.rows[0],
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ success: false, message: error.message })
  }
})

export default usersRoutes
