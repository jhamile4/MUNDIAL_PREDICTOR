import { Router } from 'express'
import { createPrediction, getMyPredictions, calculatePoints } from '../controllers/predictionsController'
import { authMiddleware } from '../middleware/auth'

const router = Router()

router.post('/', authMiddleware, createPrediction)
router.get('/me', authMiddleware, getMyPredictions)
router.post('/calculate/:matchId', calculatePoints)

export default router