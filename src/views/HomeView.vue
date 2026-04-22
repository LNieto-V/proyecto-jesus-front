<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
</script>

<template>
  <section class="hero">
    <h1>Gestión integral de fugas y presiones</h1>
    <p>Plataforma web georreferenciada para centralizar reportes, registrar presiones en hidrantes, visualizar mapas y exportar reportes.</p>
    <div class="hero-cards">
      <div class="card">
        <h3>Fugas</h3>
        <p>Registro con GPS, dirección, persona que reporta, evidencia y estado.</p>
      </div>
      <div class="card">
        <h3>Presiones</h3>
        <p>Mediciones por hidrante con histórico y georreferenciación automática.</p>
      </div>
      <div class="card">
        <h3>📶 Offline</h3>
        <p>Guarda sin internet y sincroniza cuando vuelva la conexión.</p>
      </div>
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap">
      <template v-if="auth.isAuthenticated">
        <RouterLink class="btn-primary" to="/fugas/nueva">Registrar fuga</RouterLink>
        <RouterLink class="btn" to="/dashboard">Ir al dashboard</RouterLink>
      </template>
      <template v-else>
        <RouterLink class="btn-primary" to="/login">Acceder al sistema</RouterLink>
        <p class="small" style="width:100%; margin-top: 8px;">Debe estar autenticado para realizar registros o ver reportes.</p>
      </template>
    </div>
  </section>
</template>
