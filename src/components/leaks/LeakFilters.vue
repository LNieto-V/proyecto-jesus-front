<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  (e: 'filter-change', filters: { status: string, sector: string, q: string }): void
  (e: 'export'): void
}>()

const status = ref<string>('')
const sector = ref('')
const q = ref('')

function apply() {
  emit('filter-change', {
    status: status.value,
    sector: sector.value.trim(),
    q: q.value.trim()
  })
}
</script>

<template>
  <div class="card">
    <h3>Fugas registradas</h3>
    <div class="grid2" style="grid-template-columns:repeat(4,minmax(0,1fr))">
      <div class="field">
        <label>Estado</label>
        <select v-model="status">
          <option value="">Todos</option>
          <option value="REPORTADA">REPORTADA</option>
          <option value="EN_PROCESO">EN_PROCESO</option>
          <option value="ATENDIDA">ATENDIDA</option>
          <option value="CERRADA">CERRADA</option>
        </select>
      </div>
      <div class="field">
        <label>Sector</label>
        <input v-model="sector" placeholder="Ej: San Juan" @keyup.enter="apply"/>
      </div>
      <div class="field">
        <label>Buscar</label>
        <input v-model="q" placeholder="OT, persona o dirección" @keyup.enter="apply"/>
      </div>
      <div class="field" style="align-self:end;display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn" @click="apply">Aplicar</button>
        <button class="btn" @click="$emit('export')">Exportar hoja de cálculo</button>
      </div>
    </div>
  </div>
</template>
