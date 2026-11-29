import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import authRoutes from './routes/authRoutes.js'
import vendaRoutes from './routes/vendaRoutes.js'
import { tratarErros } from './middlewares/tratarErros.js'

const app = express()

app.use(cors({ origin: process.env.FRONTEND_ORIGIN }))
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/vendas', vendaRoutes)

app.use(tratarErros)

const porta = process.env.PORT || 3000
app.listen(porta, () => {
  console.log('API rodando em http://localhost:' + porta)
})
