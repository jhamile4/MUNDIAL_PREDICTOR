import { Request, Response } from 'express'
import { pool } from '../db'

export const getMatches = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM matches ORDER BY match_date ASC')
    res.json(result.rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al obtener partidos' })
  }
}