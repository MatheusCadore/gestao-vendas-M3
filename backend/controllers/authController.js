import * as authService from '../services/authService.js'

export async function login(req, res) {
  const { email, senha } = req.body ?? {}

  if (!email || !senha || typeof email !== 'string' || typeof senha !== 'string') {
    return res.status(400).json({ erro: 'Informe e-mail e senha.' })
  }

  const resultado = await authService.login(email, senha)

  if (!resultado) {
    return res.status(401).json({ erro: 'E-mail ou senha inválidos.' })
  }

  res.json(resultado)
}
