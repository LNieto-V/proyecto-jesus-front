<script setup lang="ts">
import { ref, shallowRef, onMounted } from 'vue'
import L from 'leaflet'
import { supabase } from '@/lib/supabase'
import type { Leak, LeakStatus } from '@/types/leak'
import LeakFilters from '@/components/leaks/LeakFilters.vue'
import LeakTable from '@/components/leaks/LeakTable.vue'
import LeafletMap from '@/components/common/LeafletMap.vue'
import LeakMapMarkers from '@/components/leaks/LeakMapMarkers.vue'
import NoticeAlert from '@/components/common/NoticeAlert.vue'

const leaks = ref<Leak[]>([])
const mapInstance = shallowRef<L.Map | null>(null)
const noticeMsg = ref('')
const noticeVisible = ref(false)

function showNotice(msg: string) {
  noticeMsg.value = msg
  noticeVisible.value = true
  setTimeout(() => { noticeVisible.value = false }, 4000)
}

async function loadLeaks(filters?: { status?: string, sector?: string, q?: string }) {
  let query = supabase.from('leaks').select('*').order('created_at', { ascending: false })
  
  if (filters?.status) query = query.eq('status', filters.status)
  if (filters?.sector) query = query.ilike('sector', `%${filters.sector}%`)
  if (filters?.q) query = query.or(`reporter_name.ilike.%${filters.q}%,address.ilike.%${filters.q}%`)
  
  const { data, error } = await query
  if (!error && data) {
    leaks.value = data as any[]
  }
}

async function handleStatusChange(id: number, status: LeakStatus) {
  const { data, error } = await supabase
    .from('leaks')
    .update({ status })
    .eq('id', id)
    .select()
    .single()
    
  if (!error && data) {
    showNotice('Estado actualizado exitosamente.')
    const idx = leaks.value.findIndex(l => l.id === id)
    if (idx !== -1) leaks.value[idx].status = status
  } else {
    showNotice('Error al actualizar el estado.')
  }
}

function handleExport() {
  alert('Función de exportación de Excel se migrará próximamente.')
}

onMounted(() => loadLeaks())
</script>

<template>
  <main class="container">
    <LeakFilters @filter-change="loadLeaks" @export="handleExport" />
    
    <div class="grid2">
      <div class="card">
        <h3>Mapa</h3>
        <LeafletMap @ready="m => mapInstance = m" />
        <LeakMapMarkers :map="mapInstance" :leaks="leaks" />
      </div>
      <div>
        <LeakTable :leaks="leaks" @status-change="handleStatusChange" />
        <NoticeAlert :message="noticeMsg" :visible="noticeVisible" />
      </div>
    </div>
  </main>
</template>
