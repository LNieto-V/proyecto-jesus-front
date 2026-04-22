<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { supabase } from '@/lib/supabase'

const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')
const successMsg = ref('')
const isSignUp = ref(false)

async function handleLogin() {
  loading.value = true
  errorMsg.value = ''
  successMsg.value = ''
  
  try {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value
    })

    if (error) throw error
    
    // Redirect to originally requested page or home
    const redirectPath = (route.query.redirect as string) || '/'
    router.push(redirectPath)
  } catch (err: any) {
    errorMsg.value = err.message || 'Error al iniciar sesión'
  } finally {
    loading.value = false
  }
}

async function handleSignUp() {
  loading.value = true
  errorMsg.value = ''
  successMsg.value = ''
  
  try {
    const { error } = await supabase.auth.signUp({
      email: email.value,
      password: password.value
    })

    if (error) throw error
    
    successMsg.value = '¡Cuenta creada exitosamente! Ya puede iniciar sesión.'
    isSignUp.value = false
    password.value = ''
  } catch (err: any) {
    errorMsg.value = err.message || 'Error al crear la cuenta'
  } finally {
    loading.value = false
  }
}

function toggleMode() {
  isSignUp.value = !isSignUp.value
  errorMsg.value = ''
  successMsg.value = ''
}
</script>

<template>
  <main class="container" style="max-width: 480px; margin-top: 10vh;">
    <div class="card">
      <div style="text-align: center; margin-bottom: 24px;">
        <div class="brand" style="justify-content: center; margin-bottom: 16px;">
          <div class="brand-badge" style="border-radius: 50%; box-shadow: 0 2px 8px rgba(0,0,0,0.15);"></div>
          <div>ESSMAR <span style="font-weight:400; opacity:0.8;">| SIGVI</span></div>
        </div>
        <h3>{{ isSignUp ? 'Crear Cuenta' : 'Control de Acceso' }}</h3>
        <p class="small">
          {{ isSignUp 
            ? 'Registre su cuenta para acceder al sistema.' 
            : 'Inicie sesión para acceder a las herramientas de gestión del servicio de agua.' 
          }}
        </p>
      </div>

      <form @submit.prevent="isSignUp ? handleSignUp() : handleLogin()">
        <div class="field">
          <label>Correo electrónico</label>
          <input 
            v-model="email" 
            type="email" 
            placeholder="usuario@correo.com" 
            required 
            :disabled="loading"
          />
        </div>
        
        <div class="field">
          <label>Contraseña</label>
          <input 
            v-model="password" 
            type="password" 
            placeholder="••••••••" 
            required 
            :disabled="loading"
            :minlength="isSignUp ? 6 : undefined"
          />
          <p v-if="isSignUp" class="small" style="margin-top:4px; opacity:0.7;">Mínimo 6 caracteres</p>
        </div>

        <div v-if="errorMsg" class="notice" style="background: #fee2e2; border-color: #fca5a5; color: #b91c1c; margin-top: 16px;">
          {{ errorMsg }}
        </div>

        <div v-if="successMsg" class="notice" style="background: #dcfce7; border-color: #86efac; color: #166534; margin-top: 16px;">
          {{ successMsg }}
        </div>

        <button 
          type="submit" 
          class="btn-primary" 
          style="width: 100%; margin-top: 24px;" 
          :disabled="loading"
        >
          {{ loading 
            ? (isSignUp ? 'Creando cuenta...' : 'Iniciando sesión...') 
            : (isSignUp ? 'Crear cuenta' : 'Entrar al sistema') 
          }}
        </button>
      </form>

      <div style="margin-top: 20px; text-align: center;">
        <button 
          class="btn" 
          style="width: 100%; background: transparent; border: 1px solid var(--border); font-size: 0.9rem;"
          @click="toggleMode"
          :disabled="loading"
        >
          {{ isSignUp ? '¿Ya tiene cuenta? Iniciar sesión' : '¿No tiene cuenta? Registrarse' }}
        </button>
      </div>
      
      <div style="margin-top: 24px; text-align: center;">
        <p class="small">Sistema Interno de Gestión de Vías e Infraestructura</p>
      </div>
    </div>
  </main>
</template>
