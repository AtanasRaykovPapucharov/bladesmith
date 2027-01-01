<template>
  <label class="fs"><span>{{ label }}</span><select v-model="model"><option value="">{{ allLabel || t('common.all') }}</option><option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option></select></label>
</template>
<script setup>
import { useI18n } from 'vue-i18n'
defineProps({ label: String, options: { type: Array, required: true }, allLabel: { type: String, default: '' } })
const model = defineModel({ type: String }); const { t } = useI18n()
</script>
<style scoped>
.fs { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1 1 150px; } span { font-size: .84rem; color: var(--mute); } select { appearance: none; height: 44px; padding: 0 34px 0 12px; border: 1px solid var(--line); border-radius: 0; color: var(--ink); font: 400 1rem var(--sans); width: 100%; background: linear-gradient(45deg, transparent 50%, var(--brass) 50%) calc(100% - 17px) 19px / 6px 6px no-repeat, linear-gradient(-45deg, transparent 50%, var(--brass) 50%) calc(100% - 12px) 19px / 6px 6px no-repeat, var(--surface); text-overflow: ellipsis; } option { background: var(--raised); color: var(--ink); } select:hover { border-color: var(--brass-deep); }
</style>
