import router from '../router'
import { limparSessao, obterToken } from '../utils/session'

const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api').replace(/\/$/, '')

export async function requisicao(endpoint, { method = 'GET', dados } = {}) {
  const headers = {}
  const token = obterToken()
  const login = endpoint === '/auth/login'

  if (token && !login) headers.Authorization = 'Bearer ' + token
  if (dados) headers['Content-Type'] = 'application/json'

  const resposta = await fetch(apiUrl + endpoint, {
    method,
    headers,
    body: dados ? JSON.stringify(dados) : undefined,
  })

  if (resposta.status === 401 && obterToken() === token) {
    limparSessao()
    if (!login) {
      await router.replace({ path: '/login', query: { aviso: 'sessao-expirada' } })
    }
  }

  if (!resposta.ok) {
    const mensagem = resposta.status === 403 ? 'Acesso negado.' : 'A requisição falhou.'
    const erro = new Error(mensagem)
    erro.status = resposta.status
    throw erro
  }

  return resposta.json()
}
