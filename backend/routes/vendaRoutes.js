import { Router } from 'express'
import { exigirToken } from '../middlewares/autenticacao.js'
import { exigirPapel } from '../middlewares/autorizacao.js'
import { listar, buscarPorId } from '../controllers/vendaController.js'

const router = Router()

router.get('/', exigirToken, exigirPapel('vendedor', 'admin'), listar)
router.get('/:id', exigirToken, exigirPapel('admin'), buscarPorId)

export default router
