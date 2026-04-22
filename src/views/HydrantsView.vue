<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabase'
import type { Hydrant, HydrantCreatePayload } from '@/types/hydrant'
import NoticeAlert from '@/components/common/NoticeAlert.vue'
import HydrantForm from '@/components/hydrants/HydrantForm.vue'
import HydrantSearch from '@/components/hydrants/HydrantSearch.vue'
import HydrantList from '@/components/hydrants/HydrantList.vue'

const q = ref('')
const hydrants = ref<Hydrant[]>([])
const noticeMsg = ref('')
const noticeVisible = ref(false)

function showNotice(msg: string) {
  noticeMsg.value = msg
  noticeVisible.value = true
  setTimeout(() => { noticeVisible.value = false }, 4000)
}

async function loadHydrants() {
  let query = supabase.from('hydrants').select('*').order('created_at', { ascending: false })
  
  if (q.value.trim()) {
    query = query.or(`internal_code.ilike.%${q.value}%,common_name.ilike.%${q.value}%,address.ilike.%${q.value}%`)
  }
  
  const { data, error } = await query
  if (!error && data) {
    hydrants.value = data
  }
}

async function handleSubmit(payload: HydrantCreatePayload) {
  const { data, error } = await supabase
    .from('hydrants')
    .insert(payload)
    .select()
    .single()
    
  if (!error && data) {
    showNotice('Hidrante guardado exitosamente.')
    loadHydrants()
  } else {
    showNotice('Error guardando hidrante.')
  }
}

onMounted(() => loadHydrants())
</script>

<template>
  <main class="container">
    <div class="grid2">
      <div>
        <HydrantForm @submit="handleSubmit" />
        <NoticeAlert :message="noticeMsg" :visible="noticeVisible" />
      </div>
      <div class="card">
        <h3>Listado</h3>
        <HydrantSearch v-model="q" @search="loadHydrants" />
        <button class="btn" @click="loadHydrants" style="margin-top:10px">Cargar</button>
        <HydrantList :hydrants="hydrants" />
      </div>
    </div>
  </main>
</template>
