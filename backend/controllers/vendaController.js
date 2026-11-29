import * as vendaService from '../services/vendaService.js'

export async function listar(req, res) {
  const vendas = await vendaService.listar(req.usuario)
  res.json(vendas)
}

export async function buscarPorId(req, res) {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ erro: 'Id inválido.' })
  }

  const venda = await vendaService.buscarPorId(id)

  if (!venda) {
    return res.status(404).json({ erro: 'Venda não encontrada.' })
  }

  res.json(venda)
}
