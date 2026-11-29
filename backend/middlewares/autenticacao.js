import jwt from 'jsonwebtoken'

export function exigirToken(req, res, next) {
  const [tipo, token] = (req.get('authorization') ?? '').split(' ')

  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({ erro: 'Token ausente.' })
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] })

    req.usuario = { id: Number(payload.sub), papel: payload.papel }
    next()
  } catch {
    res.status(401).json({ erro: 'Token inválido ou expirado.' })
  }
}
