<script setup lang="ts">
import { ref, shallowRef, onMounted } from 'vue'
import L from 'leaflet'
import { supabase } from '@/lib/supabase'
import KpiCard from '@/components/common/KpiCard.vue'
import LeafletMap from '@/components/common/LeafletMap.vue'

const kpis = ref({
  leaks_total: 0,
  pressures_total: 0,
  recent_leaks: [] as any[],
  recent_pressures: [] as any[]
})

const mapData = ref({ leaks: [] as any[], pressures: [] as any[] })
const mapInstance = shallowRef<L.Map | null>(null)
const leakLayer = shallowRef<L.LayerGroup | null>(null)
const pressLayer = shallowRef<L.LayerGroup | null>(null)

async function loadData() {
  console.log('Cargando datos del panel con Supabase...')
  
  try {
    // 1. Fetch KPIs and Recent Data
    const { count: countL, error: errL1 } = await supabase.from('leaks').select('*', { count: 'exact', head: true })
    const { count: countP, error: errP1 } = await supabase.from('pressure_readings').select('*', { count: 'exact', head: true })
    
    if (errL1) console.error('Error fugas count:', errL1)
    if (errP1) console.error('Error presiones count:', errP1)

    const { data: recL } = await supabase.from('leaks').select('*').order('created_at', { ascending: false }).limit(5)
    const { data: recP } = await supabase.from('pressure_readings').select('*').order('created_at', { ascending: false }).limit(5)

    kpis.value = {
      leaks_total: countL || 0,
      pressures_total: countP || 0,
      recent_leaks: recL || [],
      recent_pressures: recP || []
    }

    // 2. Fetch Map Data - IMPORTANT: Use .neq('lat', null) for clarity
    const { data: mapL, error: errL2 } = await supabase.from('leaks').select('id, lat, lng, status, address, sector')
    const { data: mapP, error: errP2 } = await supabase.from('pressure_readings').select('id, lat, lng, value, hydrant_id')

    if (errL2) console.error('Error fetching map leaks:', errL2)
    if (errP2) console.error('Error fetching map pressures:', errP2)

    console.log('Fugas obtenidas para el mapa:', mapL?.length || 0)

    // Filtrar localmente para asegurar que no hay vacíos
    mapData.value = {
      leaks: (mapL || []).filter(l => l.lat != null && l.lng != null),
      pressures: (mapP || []).filter(p => p.lat != null && p.lng != null)
    }
    
    renderMapData()
  } catch (e) {
    console.error('Excepción cargando panel:', e)
  }
}

function renderMapData() {
  if (!mapInstance.value) return
  
  if (!leakLayer.value) leakLayer.value = L.layerGroup().addTo(mapInstance.value)
  if (!pressLayer.value) pressLayer.value = L.layerGroup().addTo(mapInstance.value)
  
  leakLayer.value.clearLayers()
  pressLayer.value.clearLayers()
  
  mapData.value.leaks.forEach(l => {
    const marker = L.circleMarker([l.lat, l.lng], { radius: 8, color: '#ef4444' })
    marker.bindPopup(`<b>Fuga #${l.id}</b><br>${l.address}<br><b>Estado:</b> ${l.status}`)
    marker.addTo(leakLayer.value!)
  })

  mapData.value.pressures.forEach(p => {
    const marker = L.circleMarker([p.lat, p.lng], { radius: 7, color: '#3b82f6' })
    marker.bindPopup(`<b>Presión #${p.id}</b><br><b>Valor:</b> ${p.value}<br><b>Hidrante:</b> ${p.hydrant_id}`)
    marker.addTo(pressLayer.value!)
  })
}

function handleMapReady(m: L.Map) {
  mapInstance.value = m
  renderMapData()
}

// Note: Excel export usually requires a backend. 
// We might need a Supabase edge function or specialized logic.
function exportLeaks() { alert('Función de exportación se moverá a Supabase Edge Functions próximamente.') }
function exportPressures() { alert('Función de exportación se moverá a Supabase Edge Functions próximamente.') }

onMounted(() => loadData())
</script>

<template>
  <main class="container">
    <div class="kpi-grid">
      <KpiCard title="Fugas (total)" :value="kpis.leaks_total" />
      <KpiCard title="Presiones (total)" :value="kpis.pressures_total" />
      <KpiCard title="Última fuga" :value="kpis.recent_leaks.length ? `#${kpis.recent_leaks[0].id}` : '—'" />
      <KpiCard title="Última presión" :value="kpis.recent_pressures.length ? `#${kpis.recent_pressures[0].id}` : '—'" />
    </div>

    <div class="card">
      <h3>Mapa GIS</h3>
      <div class="small">Fugas: rojo • Presiones: azul</div>
      <LeafletMap style="margin-top:10px" @ready="handleMapReady" />
      
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px">
        <button class="btn" @click="loadData">Recargar datos</button>
        <button class="btn" @click="exportLeaks">Exportar fugas (Excel)</button>
        <button class="btn" @click="exportPressures">Exportar presiones (Excel)</button>
      </div>
    </div>
  </main>
</template>
