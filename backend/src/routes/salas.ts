import { Router } from 'express'
import { getSalas, createSala, joinSala } from '../controllers/salasController'
import { authMiddleware } from '../middleware/auth'

const router = Router()

router.get('/', authMiddleware, getSalas)
router.post('/', authMiddleware, createSala)
router.post('/join', authMiddleware, joinSala)

export default router