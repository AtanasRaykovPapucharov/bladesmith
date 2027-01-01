<template>
  <ul class="bl">
    <li v-for="(r, i) in shown" :key="i" :title="label(r) + ': ' + r.value"><span class="lb">{{ label(r) }}</span><span class="tr"><i :style="{ width: (r.value / max * 100) + '%' }" /></span><span class="v num">{{ r.value }}</span></li>
    <li v-if="!rows.length" class="mute">{{ t('common.none') }}</li>
  </ul>
</template>
<script setup>
import { computed } from 'vue'
import { useContent } from '@/composables/useContent'
const p = defineProps({ rows: { type: Array, required: true }, format: { type: Function, default: null }, limit: { type: Number, default: 7 } })
const { t, l } = useContent()
const label = (r) => p.format ? p.format(r.label) : l(r.label)
const max = computed(() => Math.max(1, ...p.rows.map(r => r.value)))
const shown = computed(() => p.rows.slice(0, p.limit))
</script>
<style scoped>
.bl { list-style: none; margin: 0; padding: 0; } li { display: grid; grid-template-columns: minmax(90px, 42%) 1fr 32px; gap: 12px; align-items: center; padding: 6px 0; font-size: .93rem; } .lb { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .tr { height: 10px; } .tr i { display: block; height: 10px; min-width: 3px; background: var(--s1); border-radius: 0 4px 4px 0; } .v { text-align: right; color: var(--mute); }
</style>
