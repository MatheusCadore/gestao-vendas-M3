<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { buscarVendaPorId } from '../services/vendaService'
import { formatarData, formatarValor } from '../utils/formatacao'

const route = useRoute()
const router = useRouter()
const venda = ref(null)
const carregando = ref(true)
const erro = ref('')

async function carregarDetalhes(id) {
  carregando.value = true
  erro.value = ''
  venda.value = null

  try {
    const dados = await buscarVendaPorId(id)
    if (route.params.id === id) venda.value = dados
  } catch (falha) {
    if (route.params.id !== id) return
    if (falha.status === 400) erro.value = 'Código da venda inválido.'
    else if (falha.status === 403) {
      router.replace({ path: '/vendas', query: { aviso: 'acesso-negado' } })
    }
    else if (falha.status === 404) erro.value = 'Venda não encontrada.'
    else if (falha.status !== 401) erro.value = 'Não foi possível carregar os detalhes.'
  } finally {
    if (route.params.id === id) carregando.value = false
  }
}

function voltarParaVendas() {
  router.push('/vendas')
}

watch(() => route.params.id, carregarDetalhes, { immediate: true })
</script>

<template>
  <section class="painel">
    <button type="button" @click="voltarParaVendas">Voltar à lista</button>
    <h1>Detalhes da venda</h1>
    <p v-if="carregando" role="status">Carregando detalhes...</p>
    <p v-else-if="erro" class="aviso" role="alert">{{ erro }}</p>
    <dl v-else-if="venda">
      <dt>Código</dt><dd>{{ venda.id }}</dd>
      <dt>Cliente</dt><dd>{{ venda.cliente }}</dd>
      <dt>Valor</dt><dd>{{ formatarValor(venda.valor) }}</dd>
      <dt>Data</dt><dd>{{ formatarData(venda.data) }}</dd>
      <dt>Vendedor</dt><dd>{{ venda.vendedor.nome }}</dd>
      <dt>E-mail do vendedor</dt><dd>{{ venda.vendedor.email }}</dd>
    </dl>
  </section>
</template>
