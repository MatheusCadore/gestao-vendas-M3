<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { login } from '../services/authService'
import { salvarSessao } from '../utils/session'

const route = useRoute()
const router = useRouter()
const email = ref('')
const senha = ref('')
const erro = ref('')
const carregando = ref(false)

function validarFormulario() {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) && senha.value.trim() !== ''
}

async function realizarLogin() {
  erro.value = ''
  if (!validarFormulario()) {
    erro.value = 'Informe um e-mail válido e a senha.'
    return
  }
  carregando.value = true

  try {
    const { token, usuario } = await login(email.value, senha.value)
    salvarSessao(token, usuario)
    await router.replace('/vendas')
  } catch (falha) {
    erro.value = falha.status === 401
      ? 'E-mail ou senha inválidos.'
      : 'Não foi possível entrar. Tente novamente.'
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <section class="painel login">
    <h1>Login</h1>
    <p v-if="route.query.aviso === 'sessao-expirada'" class="aviso" role="status">
      Sua sessão expirou. Entre novamente.
    </p>
    <form novalidate @submit.prevent="realizarLogin">
      <label for="email">E-mail</label>
      <input id="email" v-model.trim="email" type="email" autocomplete="username" required>
      <label for="senha">Senha</label>
      <input id="senha" v-model="senha" type="password" autocomplete="current-password" required>
      <p v-if="erro" class="aviso" role="alert">{{ erro }}</p>
      <button :disabled="carregando">{{ carregando ? 'Entrando...' : 'Entrar' }}</button>
    </form>
  </section>
</template>
