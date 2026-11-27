import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import VendasView from '../views/VendasView.vue'
import VendaDetalhesView from '../views/VendaDetalhesView.vue'
import { isAutenticado, obterUsuario } from '../utils/session'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: LoginView, meta: { papeis: [] } },
    { path: '/vendas', component: VendasView, meta: { papeis: ['vendedor', 'admin'] } },
    { path: '/vendas/:id', component: VendaDetalhesView, meta: { papeis: ['admin'] } },
  ],
})

function verificarAcesso(destino) {
  const papeis = destino.meta.papeis
  if (!papeis?.length) return
  if (!isAutenticado()) return '/login'

  const { papel } = obterUsuario()
  if (!['vendedor', 'admin'].includes(papel)) return '/login'
  if (!papeis.includes(papel)) {
    return { path: '/vendas', query: { aviso: 'acesso-negado' } }
  }
}

router.beforeEach(verificarAcesso)

export default router
