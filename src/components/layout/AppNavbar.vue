<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import { useAuthStore } from '@/stores/auth'

const { isDark, toggle } = useTheme()
const auth = useAuthStore()
const router = useRouter()

async function handleLogout() {
  await auth.signOut()
  router.push('/login')
}
</script>

<template>
  <header class="navbar">
    <div class="brand">
      <div class="brand-badge" style="border-radius: 50%; box-shadow: 0 2px 8px rgba(0,0,0,0.15);"></div>
      <div>ESSMAR <span style="font-weight:400; opacity:0.8;">| SIGVI</span></div>
    </div>
    <nav class="nav-links">
      <RouterLink to="/">Inicio</RouterLink>
      <template v-if="auth.isAuthenticated">
        <!-- Any logged in user can report a leak -->
        <RouterLink to="/fugas/nueva">Reportar Emergencia</RouterLink>

        <!-- Admin only management and reports -->
        <template v-if="auth.isAdmin">
          <RouterLink to="/fugas">Gestión de Fugas</RouterLink>
          <RouterLink to="/hidrantes">Inventario Hidrantes</RouterLink>
          <RouterLink to="/presiones/nueva">Control de Presiones</RouterLink>
          <RouterLink to="/dashboard">Panel de Control</RouterLink>
        </template>

        <span class="small" style="opacity:0.7;">{{ auth.userEmail }}</span>
        <button class="btn" @click="handleLogout">Salir</button>
      </template>
      <template v-else>
        <RouterLink to="/login">Entrar</RouterLink>
      </template>
      <button class="btn" @click="toggle">
        {{ isDark ? 'Modo Claro' : 'Modo Oscuro' }}
      </button>
    </nav>
  </header>
</template>
