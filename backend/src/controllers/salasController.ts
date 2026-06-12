import { Request, Response } from 'express'
import { pool } from '../db'
import { AuthRequest } from '../middleware/auth'

export const getSalas = async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT s.*, COUNT(sm.user_id) as member_count
       FROM salas s
       LEFT JOIN sala_members sm ON s.id = sm.sala_id
       WHERE s.created_by = $1
       GROUP BY s.id`,
      [req.userId]
    )
    res.json(result.rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al obtener salas' })
  }
}

export const createSala = async (req: AuthRequest, res: Response) => {
  const { name, maxMembers } = req.body
  try {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase()
    const result = await pool.query(
      `INSERT INTO salas (name, code, created_by, max_members)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [name, code, req.userId, maxMembers || 10]
    )
    const sala = result.rows[0]
    await pool.query(
      'INSERT INTO sala_members (sala_id, user_id) VALUES ($1, $2)',
      [sala.id, req.userId]
    )
    res.status(201).json(sala)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al crear sala' })
  }
}

export const joinSala = async (req: AuthRequest, res: Response) => {
  const { code } = req.body
  try {
    const sala = await pool.query('SELECT * FROM salas WHERE code = $1', [code])
    if (sala.rows.length === 0) {
      res.status(404).json({ error: 'Sala no encontrada' })
      return
    }
    await pool.query(
      'INSERT INTO sala_members (sala_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [sala.rows[0].id, req.userId]
    )
    res.json(sala.rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al unirse a la sala' })
  }
}