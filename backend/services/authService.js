import jwt from 'jsonwebtoken'
import * as usuarioRepository from '../repositories/usuarioRepository.js'
import { conferirSenha } from './senhaService.js'

export async function login(email, senha) {
  const usuario = await usuarioRepository.buscarPorEmail(email)
  if (!usuario) return null

  const senhaCorreta = await conferirSenha(senha, usuario.senhaHash)
  if (!senhaCorreta) return null

  const token = jwt.sign(
    { sub: String(usuario.id), papel: usuario.papel },
    process.env.JWT_SECRET,
    { expiresIn: '1h' },
  )

  return {
    token,
    usuario: { id: usuario.id, nome: usuario.nome, papel: usuario.papel },
  }
}
