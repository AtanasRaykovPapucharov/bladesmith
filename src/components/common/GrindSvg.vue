<template>
  <svg :viewBox="`0 0 ${w} ${h}`" class="gr" :role="label ? 'img' : undefined" :aria-label="label || undefined" :aria-hidden="label ? undefined : true">
    <defs><pattern :id="pid" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--steel)" stroke-width="1.1" opacity=".55" /></pattern></defs>
    <line :x1="w / 2" y1="2" :x2="w / 2" :y2="h - 2" stroke="var(--brass-deep)" stroke-dasharray="10 3 2 3" stroke-width=".7" />
    <path :d="d" :fill="`url(#${pid})`" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round" />
  </svg>
</template>
<script setup>
import { computed, useId } from 'vue'
import { sectionPath } from '@/utils/geometry'
const p = defineProps({ grind: { type: String, required: true }, thickness: { type: Number, default: 4 }, height: { type: Number, default: 28 }, angle: { type: Number, default: 20 }, w: { type: Number, default: 130 }, h: { type: Number, default: 190 }, xk: { type: Number, default: 3.2 }, label: { type: String, default: '' } })
const pid = 'hatch' + useId().replace(/\W/g, '')
const d = computed(() => sectionPath(p.grind, p, { cx: p.w / 2, top: 12, scale: (p.h - 24) / p.height, xk: p.xk }))
</script>
<style scoped>.gr { width: 100%; height: auto; display: block; }</style>
