import * as vendaRepository from '../repositories/vendaRepository.js'

export function listar(usuario) {
  if (usuario.papel === 'admin') {
    return vendaRepository.listarTodas()
  }
  return vendaRepository.listarPorVendedor(usuario.id)
}

export function buscarPorId(id) {
  return vendaRepository.buscarPorId(id)
}
