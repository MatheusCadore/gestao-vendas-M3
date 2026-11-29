<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { listarVendas } from '../services/vendaService'
import { isAdmin, limparSessao, obterUsuario } from '../utils/session'
import { formatarData, formatarValor } from '../utils/formatacao'

const route = useRoute()
const router = useRouter()
const usuario = obterUsuario()
const admin = isAdmin()
const vendas = ref([])
const carregando = ref(true)
const erro = ref('')

async function carregarVendas() {
  carregando.value = true
  erro.value = ''

  try {
    vendas.value = await listarVendas()
  } catch (falha) {
    if (falha.status === 403) erro.value = falha.message
    else if (falha.status !== 401) erro.value = 'Não foi possível carregar as vendas.'
  } finally {
    carregando.value = false
  }
}

function abrirDetalhes(id) {
  router.push('/vendas/' + id)
}

function realizarLogout() {
  limparSessao()
  router.replace('/login')
}

onMounted(carregarVendas)
</script>

<template>
  <section class="painel">
    <div class="titulo">
      <div>
        <h1>Lista de vendas</h1>
        <p>{{ usuario.nome }} · {{ admin ? 'Administrador' : 'Vendedor' }}</p>
      </div>
      <button type="button" @click="realizarLogout">Sair</button>
    </div>

    <p v-if="route.query.aviso === 'acesso-negado'" class="aviso" role="alert">
      Acesso negado. Você não tem permissão para ver os detalhes desta venda.
    </p>
    <p v-if="carregando" role="status">Carregando vendas...</p>
    <p v-else-if="erro" class="aviso" role="alert">{{ erro }}</p>
    <p v-else-if="!vendas.length">Nenhuma venda encontrada.</p>
    <div v-else class="tabela">
      <table>
        <thead>
          <tr>
            <th scope="col">Cliente</th>
            <th scope="col">Valor</th>
            <th scope="col">Data</th>
            <th scope="col">Vendedor</th>
            <th v-if="admin" scope="col">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="venda in vendas" :key="venda.id">
            <td>{{ venda.cliente }}</td>
            <td>{{ formatarValor(venda.valor) }}</td>
            <td>{{ formatarData(venda.data) }}</td>
            <td>{{ venda.vendedor.nome }}</td>
            <td v-if="admin">
              <a :href="'/vendas/' + venda.id" @click.left.exact.prevent="abrirDetalhes(venda.id)">
                Ver detalhes
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
