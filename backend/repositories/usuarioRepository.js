import { prisma } from '../config/prisma.js'

export function buscarPorEmail(email) {
  return prisma.usuario.findUnique({ where: { email } })
}
