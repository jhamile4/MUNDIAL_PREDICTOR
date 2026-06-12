import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import matchesRouter from './routes/matches'
import rankingsRouter from './routes/rankings'
import salasRouter from './routes/salas'
import authRouter from './routes/auth'
import predictionsRouter from './routes/predictions'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRouter)
app.use('/api/matches', matchesRouter)
app.use('/api/rankings', rankingsRouter)
app.use('/api/salas', salasRouter)
app.use('/api/predictions', predictionsRouter)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: '🚀 MundialPredictor API running' })
})

app.listen(PORT, () => {
  console.log(`🚀 Backend corriendo en http://localhost:${PORT}`)
})