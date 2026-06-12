import { Request, Response } from 'express'
import { pool } from '../db'
import { AuthRequest } from '../middleware/auth'

export const createPrediction = async (req: AuthRequest, res: Response) => {
  const { matchId, salaId, predictedHome, predictedAway } = req.body
  try {
    const result = await pool.query(
      `INSERT INTO predictions (user_id, match_id, sala_id, predicted_home, predicted_away)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id, match_id, sala_id)
       DO UPDATE SET predicted_home = $4, predicted_away = $5
       RETURNING *`,
      [req.userId, matchId, salaId, predictedHome, predictedAway]
    )
    res.status(201).json(result.rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al guardar predicción' })
  }
}

export const getMyPredictions = async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT p.*, m.home_team, m.away_team, m.home_flag, m.away_flag, 
              m.home_score, m.away_score, m.match_date, m.status as match_status
       FROM predictions p
       JOIN matches m ON p.match_id = m.id
       WHERE p.user_id = $1
       ORDER BY m.match_date DESC`,
      [req.userId]
    )
    res.json(result.rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al obtener predicciones' })
  }
}

export const calculatePoints = async (req: Request, res: Response) => {
  const { matchId } = req.params
  try {
    const match = await pool.query('SELECT * FROM matches WHERE id = $1', [matchId])
    if (match.rows.length === 0 || match.rows[0].status !== 'finished') {
      res.status(400).json({ error: 'Partido no finalizado' })
      return
    }
    const { home_score, away_score } = match.rows[0]
    const predictions = await pool.query('SELECT * FROM predictions WHERE match_id = $1', [matchId])

    for (const pred of predictions.rows) {
      let points = 0
      const { predicted_home, predicted_away } = pred

      // Resultado exacto
      if (predicted_home === home_score && predicted_away === away_score) {
        points = 5
      }
      // Ganador correcto
      else if (
        (predicted_home > predicted_away && home_score > away_score) ||
        (predicted_home < predicted_away && home_score < away_score) ||
        (predicted_home === predicted_away && home_score === away_score)
      ) {
        points = 3
        // Diferencia de goles correcta
        if (predicted_home - predicted_away === home_score - away_score) {
          points = 3 + 2
        }
      }

      await pool.query(
        'UPDATE predictions SET points_earned = $1, status = $2 WHERE id = $3',
        [points, points > 0 ? 'correct' : 'wrong', pred.id]
      )
      await pool.query(
        'UPDATE users SET total_points = total_points + $1 WHERE id = $2',
        [points, pred.user_id]
      )
    }
    res.json({ message: 'Puntos calculados correctamente' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Error al calcular puntos' })
  }
}