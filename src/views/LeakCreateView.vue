<script setup lang="ts">
import { ref } from 'vue'
import { supabase } from '@/lib/supabase'
import { useOfflineSync } from '@/composables/useOfflineSync'
import type { LeakCreatePayload } from '@/types/leak'
import LeakForm from '@/components/leaks/LeakForm.vue'
import NoticeAlert from '@/components/common/NoticeAlert.vue'

const { addToQueue, syncAll } = useOfflineSync()

const noticeMsg = ref('')
const noticeVisible = ref(false)

function showNotice(msg: string) {
  noticeMsg.value = msg
  noticeVisible.value = true
  setTimeout(() => { noticeVisible.value = false }, 4000)
}

async function handleSubmit(payload: LeakCreatePayload, photo: File | null) {
  if (!navigator.onLine) {
    await addToQueue({ type: 'LEAK', payload })
    showNotice('📶 Sin internet. Guardado offline.')
    return
  }
  
  // 1. Insert Record
  const { data: created, error } = await supabase
    .from('leaks')
    .insert(payload)
    .select()
    .single()

  if (!error && created) {
    // 2. Upload Photo if exists
    if (photo) {
      const fileExt = photo.name.split('.').pop()
      const fileName = `${created.id}_${Date.now()}.${fileExt}`
      const filePath = `leaks/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('leaks')
        .upload(filePath, photo)

      if (!uploadError) {
        // 3. Update record with photo path
        await supabase
          .from('leaks')
          .update({ photo_path: filePath })
          .eq('id', created.id)
      }
    }
    showNotice(`Fuga registrada exitosamente (ID ${created.id}).`)
  } else {
    await addToQueue({ type: 'LEAK', payload })
    showNotice('Error enviando datos. Guardado de forma local (offline).')
  }
}
</script>

<template>
  <main class="container">
    <div class="grid2">
      <div>
        <LeakForm @submit="handleSubmit" @sync="syncAll" />
        <NoticeAlert :message="noticeMsg" :visible="noticeVisible" />
      </div>
      
      <div class="card">
        <h3>WhatsApp / Chatbot (demo)</h3>
        <div class="small">Nota: El receptor de WhatsApp se migrará próximamente a Supabase Edge Functions.</div>
      </div>
    </div>
  </main>
</template>
