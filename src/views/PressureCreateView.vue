<script setup lang="ts">
import { ref } from 'vue'
import { supabase } from '@/lib/supabase'
import { useOfflineSync } from '@/composables/useOfflineSync'
import type { PressureCreatePayload } from '@/types/pressure'
import PressureForm from '@/components/pressures/PressureForm.vue'
import NoticeAlert from '@/components/common/NoticeAlert.vue'

const { addToQueue, syncAll } = useOfflineSync()

const noticeMsg = ref('')
const noticeVisible = ref(false)

function showNotice(msg: string) {
  noticeMsg.value = msg
  noticeVisible.value = true
  setTimeout(() => { noticeVisible.value = false }, 4000)
}

async function handleSubmit(payload: PressureCreatePayload) {
  if (!navigator.onLine) {
    await addToQueue({ type: 'PRESSURE', payload })
    showNotice('📶 Sin internet. Guardado offline.')
    return
  }
  
  const { data, error } = await supabase
    .from('pressure_readings')
    .insert(payload)
    .select()
    .single()

  if (!error && data) {
    showNotice(`Medición registrada exitosamente (ID ${data.id}).`)
  } else {
    await addToQueue({ type: 'PRESSURE', payload })
    showNotice('Error enviando datos. Guardado de forma local (offline).')
  }
}
</script>

<template>
  <main class="container">
    <div class="grid2">
      <div>
        <PressureForm @submit="handleSubmit" @sync="syncAll" />
        <NoticeAlert :message="noticeMsg" :visible="noticeVisible" />
      </div>
      <div class="card">
        <h3>WhatsApp / Chatbot (demo)</h3>
        <pre class="small">PRESION; hidrante=H-100; valor=35; usuario=Operario 1; fecha=2026-02-10T10:00:00</pre>
        <div class="small">Nota: La integración de WhatsApp se migrará a Supabase Edge Functions.</div>
      </div>
    </div>
  </main>
</template>
