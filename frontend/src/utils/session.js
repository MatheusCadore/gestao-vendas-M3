export function salvarSessao(token, usuario) {
  sessionStorage.setItem('token', token)
  sessionStorage.setItem('usuario', JSON.stringify(usuario))
}

export function obterToken() {
  return sessionStorage.getItem('token')
}

export function obterUsuario() {
  return JSON.parse(sessionStorage.getItem('usuario'))
}

export function limparSessao() {
  sessionStorage.removeItem('token')
  sessionStorage.removeItem('usuario')
}

export function isAutenticado() {
  return Boolean(obterToken() && obterUsuario())
}

export function isAdmin() {
  return obterUsuario()?.papel === 'admin'
}
