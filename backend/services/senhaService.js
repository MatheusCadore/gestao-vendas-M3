import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

const scryptAsync = promisify(scrypt)

export async function gerarHash(senha) {
  const salt = randomBytes(16).toString('hex')
  const hash = await scryptAsync(senha, salt, 64)
  return salt + ':' + hash.toString('hex')
}

export async function conferirSenha(senha, armazenado) {
  const [salt, hashHex] = armazenado.split(':')
  const hash = await scryptAsync(senha, salt, 64)
  return timingSafeEqual(hash, Buffer.from(hashHex, 'hex'))
}
