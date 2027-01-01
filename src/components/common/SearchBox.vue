<template><label class="sb"><span>{{ label || t('common.search') }}</span><span class="w"><q-icon :name="icons.search" size="19px" /><input v-model="model" type="search" :placeholder="placeholder"></span></label></template>
<script setup>
import { useI18n } from 'vue-i18n'
import { icons } from '@/icons'
defineProps({ label: { type: String, default: '' }, placeholder: { type: String, default: '' } })
const model = defineModel({ type: String }); const { t } = useI18n()
</script>
<style scoped>.sb { display: flex; flex-direction: column; gap: 4px; flex: 2 1 220px; min-width: 0; } .sb > span:first-child { font-size: .84rem; color: var(--mute); } .w { display: flex; align-items: center; gap: 9px; height: 44px; border: 1px solid var(--line); padding: 0 12px; background: var(--surface); color: var(--mute); } .w:focus-within { border-color: var(--brass); } input { flex: 1; min-width: 0; background: none; border: 0; outline: 0; color: var(--ink); font: 400 1rem var(--sans); }</style>
