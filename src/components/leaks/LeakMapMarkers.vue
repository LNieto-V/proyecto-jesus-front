<script setup lang="ts">
import { watch, shallowRef, onUnmounted } from 'vue'
import L from 'leaflet'
import { supabase } from '@/lib/supabase'
import type { Leak } from '@/types/leak'

const props = defineProps<{
  map: L.Map | null
  leaks: Leak[]
}>()

const layer = shallowRef<L.LayerGroup | null>(null)

watch(() => [props.map, props.leaks] as const, ([m, list]) => {
  if (!m) return
  
  if (!layer.value) {
    layer.value = L.layerGroup().addTo(m)
  }
  
  layer.value.clearLayers()
  
  list.forEach(l => {
    if (l.lat != null && l.lng != null) {
      const marker = L.circleMarker([l.lat, l.lng], { radius: 8, color: '#ef4444' })
      let popupContent = `<b>Fuga #${l.id}</b><br>${l.address}<br><b>Estado:</b> ${l.status}`
      
      if (l.photo_path) {
        const { data } = supabase.storage.from('leaks').getPublicUrl(l.photo_path)
        popupContent += `<br><img src="${data.publicUrl}" style="width:100%; max-width:200px; margin-top:8px; border-radius:4px" />`
      }
      
      marker.bindPopup(popupContent)
      marker.addTo(layer.value!)
    }
  })
}, { immediate: true })

onUnmounted(() => {
  if (layer.value) layer.value.clearLayers()
})
</script>

<template>
  <div></div>
</template>
