import { prisma } from '../config/prisma.js'

const camposLista = {
  id: true,
  cliente: true,
  valor: true,
  data: true,
  vendedor: { select: { nome: true } },
}

export function listarTodas() {
  return prisma.venda.findMany({
    select: camposLista,
    orderBy: { data: 'desc' },
  })
}

export function listarPorVendedor(vendedorId) {
  return prisma.venda.findMany({
    where: { vendedorId },
    select: camposLista,
    orderBy: { data: 'desc' },
  })
}

export function buscarPorId(id) {
  return prisma.venda.findUnique({
    where: { id },
    select: {
      id: true,
      cliente: true,
      valor: true,
      data: true,
      vendedorId: true,
      vendedor: { select: { nome: true, email: true } },
    },
  })
}
