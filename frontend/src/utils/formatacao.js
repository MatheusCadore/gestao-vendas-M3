const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function formatarValor(valor) {
  return moeda.format(Number(valor))
}

export function formatarData(data) {
  const partes = /^(\d{4})-(\d{2})-(\d{2})/.exec(data)
  if (!partes) return data
  return partes[3] + '/' + partes[2] + '/' + partes[1]
}
