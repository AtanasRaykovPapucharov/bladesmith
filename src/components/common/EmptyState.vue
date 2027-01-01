<template><div class="es"><BrandMark /><p>{{ text }}</p><slot /></div></template>
<script setup>
import BrandMark from './BrandMark.vue'
defineProps({ text: { type: String, default: '' } })
</script>
<style scoped>.es { padding: 64px 20px; text-align: center; border: 1px dashed var(--line); color: var(--mute); display: flex; flex-direction: column; align-items: center; gap: 16px; } p { margin: 0; max-width: 44ch; font: 400 1.14rem/1.4 var(--serif); }</style>
