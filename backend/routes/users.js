import { Router } from 'express'
import argon2 from 'argon2'
import pool from '../models/postgres.js'

const usersRoutes = Router()

// Login: find user and check password (do NOT insert here)
usersRoutes.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password required' })
    }

    const result = await pool.query(
      `SELECT id, username, password_hash FROM users WHERE username = $1`,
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
        message: 'This account has an old password. Register a new account (or delete this user in the DB) and try again.',
      })
    }

    const isValid = await argon2.verify(user.password_hash, password)
    if (!isValid) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' })
    }

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user: { id: user.id, username: user.username },
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ success: false, message: error.message })
  }
})

// Register: create user with argon2 hashed password
usersRoutes.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password required' })
    }

    const passwordHash = await argon2.hash(password)
    const result = await pool.query(
      `INSERT INTO users (username, password_hash)
       VALUES ($1, $2)
       RETURNING id, username`,
      [username, passwordHash]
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

export default usersRoutes
