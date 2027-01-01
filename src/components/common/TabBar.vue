<template><div class="tb" role="tablist"><button v-for="(o, i) in tabs" :key="o.id" ref="els" role="tab" :aria-selected="model === o.id" :tabindex="model === o.id ? 0 : -1" @click="model = o.id" @keydown.right="go(i + 1)" @keydown.left="go(i - 1)">{{ o.label }}</button></div></template>
<script setup>
import { ref } from 'vue'
const p = defineProps({ tabs: { type: Array, required: true } }); const model = defineModel({ type: String }); const els = ref([])
const go = (i) => { const n = (i + p.tabs.length) % p.tabs.length; model.value = p.tabs[n].id; els.value[n]?.focus() }
</script>
<style scoped>.tb { display: flex; gap: 26px; border-bottom: 1px solid var(--line); overflow-x: auto; margin-bottom: 30px; } button { background: none; border: 0; padding: 12px 0 11px; color: var(--mute); font: 480 1.1rem var(--serif); cursor: pointer; white-space: nowrap; border-bottom: 3px solid transparent; margin-bottom: -1px; } button:hover { color: var(--ink); } button[aria-selected='true'] { color: var(--ink); border-color: var(--brass); }</style>
