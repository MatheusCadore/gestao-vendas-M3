import { requisicao } from './api'

export function listarVendas() {
  return requisicao('/vendas')
}

export function buscarVendaPorId(id) {
  return requisicao('/vendas/' + encodeURIComponent(id))
}
