<template><div class="es"><BrandMark /><component :is="page ? 'h1' : 'p'" class="t">{{ text }}</component><slot /></div></template>
<script setup>
import BrandMark from './BrandMark.vue'
defineProps({ text: { type: String, default: '' }, page: Boolean })
</script>
<style scoped>.es { padding: 64px 20px; text-align: center; border: 1px dashed var(--line); color: var(--mute); display: flex; flex-direction: column; align-items: center; gap: 16px; } .t { margin: 0; letter-spacing: 0; max-width: 44ch; font: 400 1.14rem/1.4 var(--serif); }</style>
