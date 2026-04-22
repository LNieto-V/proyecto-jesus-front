<script setup lang="ts">
import type { Leak, LeakStatus } from '@/types/leak'

defineProps<{
  leaks: Leak[]
}>()

const emit = defineEmits<{
  (e: 'status-change', id: number, status: LeakStatus): void
}>()
</script>

<template>
  <div class="card">
    <h3>Listado</h3>
    <div style="overflow:auto">
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>OT</th>
            <th>Sector</th>
            <th>Estado</th>
            <th>Dirección</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="l in leaks" :key="l.id">
            <td>{{ l.id }}</td>
            <td>{{ l.work_order || '' }}</td>
            <td>{{ l.sector || '' }}</td>
            <td><span class="badge">{{ l.status }}</span></td>
            <td>{{ l.address }}</td>
            <td>
              <select 
                :value="l.status" 
                @change="e => emit('status-change', l.id, (e.target as HTMLSelectElement).value as LeakStatus)">
                <option value="REPORTADA">REPORTADA</option>
                <option value="EN_PROCESO">EN_PROCESO</option>
                <option value="ATENDIDA">ATENDIDA</option>
                <option value="CERRADA">CERRADA</option>
              </select>
            </td>
          </tr>
          <tr v-if="!leaks.length">
            <td colspan="6" style="text-align:center">No hay fugas para mostrar.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
