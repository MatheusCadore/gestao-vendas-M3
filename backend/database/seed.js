import { prisma } from '../config/prisma.js'
import { gerarHash } from '../services/senhaService.js'

async function main() {
  await prisma.venda.deleteMany()
  await prisma.usuario.deleteMany()

  await prisma.usuario.create({
    data: { nome: 'Carla Admin', email: 'admin@vendas.com', senhaHash: await gerarHash('admin123'), papel: 'admin' },
  })
  const ana = await prisma.usuario.create({
    data: { nome: 'Ana Souza', email: 'ana@vendas.com', senhaHash: await gerarHash('ana123'), papel: 'vendedor' },
  })
  const bruno = await prisma.usuario.create({
    data: { nome: 'Bruno Lima', email: 'bruno@vendas.com', senhaHash: await gerarHash('bruno123'), papel: 'vendedor' },
  })

  await prisma.venda.createMany({
    data: [
      { cliente: 'Mercado Bom Preço', valor: 1250.0, data: new Date('2026-10-01'), vendedorId: ana.id },
      { cliente: 'Padaria Pão Quente', valor: 380.5, data: new Date('2026-10-04'), vendedorId: ana.id },
      { cliente: 'Farmácia Vida', valor: 2100.0, data: new Date('2026-10-09'), vendedorId: ana.id },
      { cliente: 'Loja do Zé', valor: 799.9, data: new Date('2026-10-15'), vendedorId: ana.id },
      { cliente: 'Auto Peças Sul', valor: 3450.0, data: new Date('2026-10-22'), vendedorId: ana.id },
      { cliente: 'Restaurante Sabor', valor: 560.0, data: new Date('2026-11-03'), vendedorId: ana.id },
      { cliente: 'Papelaria Central', valor: 215.75, data: new Date('2026-10-02'), vendedorId: bruno.id },
      { cliente: 'Academia Força', valor: 1890.0, data: new Date('2026-10-12'), vendedorId: bruno.id },
      { cliente: 'Pet Shop Amigo', valor: 640.3, data: new Date('2026-10-28'), vendedorId: bruno.id },
      { cliente: 'Construtora Alfa', valor: 9800.0, data: new Date('2026-11-10'), vendedorId: bruno.id },
    ],
  })

  console.log('Seed concluído: 3 usuários e 10 vendas.')
}

main()
  .catch((erro) => {
    console.error(erro)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
