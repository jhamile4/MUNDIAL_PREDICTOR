import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { pool } from '../db'
import { AuthRequest } from '../middleware/auth'

export const register = async (req: Request, res: Response) => {
  const { email, name, username, password, favoriteTeam, avatar } = req.body
  try {
    const exists = await pool.query('SELECT id FROM users WHERE email = $1 OR username = $2', [email, username])
    if (exists.rows.length > 0) {
      res.status(400).json({ error: 'Email o username ya existe' })
      return
    }
    const hashed = await bcrypt.hash(password, 10)
    const result = await pool.query(
      `INSERT INTO users (email, name, username, password_hash, favorite_team, avatar)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, email, name, username, avatar, favorite_team, total_points, streak`,
      [email, name, username, hashed, favoriteTeam, avatar || '🏆']
    )
    const user = result.rows[0]
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' })
    res.status(201).json({ user, token })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al registrar usuario' })
  }
}

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body
  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email])
    if (result.rows.length === 0) {
      res.status(401).json({ error: 'Credenciales incorrectas' })
      return
    }
    const user = result.rows[0]
    const valid = await bcrypt.compare(password, user.password_hash)
    if (!valid) {
      res.status(401).json({ error: 'Credenciales incorrectas' })
      return
    }
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' })
    res.json({
      user: {
        id: user.id, email: user.email, name: user.name,
        username: user.username, avatar: user.avatar,
        favorite_team: user.favorite_team, total_points: user.total_points, streak: user.streak
      },
      token
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al iniciar sesión' })
  }
}

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT id, email, name, username, avatar, favorite_team, total_points, streak, best_streak FROM users WHERE id = $1',
      [req.userId]
    )
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Usuario no encontrado' })
      return
    }
    res.json(result.rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al obtener usuario' })
  }
}