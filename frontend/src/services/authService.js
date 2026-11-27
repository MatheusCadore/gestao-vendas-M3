import { requisicao } from './api'

export function login(email, senha) {
  return requisicao('/auth/login', { method: 'POST', dados: { email, senha } })
}
