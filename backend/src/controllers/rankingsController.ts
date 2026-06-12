import { Request, Response } from 'express'
import { pool } from '../db'

export const getRankings = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT u.id, u.name, u.username, u.avatar, u.favorite_team, u.total_points, u.streak,
              COUNT(p.id)::int AS predictions_count,
              COUNT(CASE WHEN p.status = 'correct' THEN 1 END)::int AS correct_count
       FROM users u
       LEFT JOIN predictions p ON u.id = p.user_id
       GROUP BY u.id
       ORDER BY u.total_points DESC
       LIMIT 20`
    )
    res.json(result.rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al obtener ranking' })
  }
}