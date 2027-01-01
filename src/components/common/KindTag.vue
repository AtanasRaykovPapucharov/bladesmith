<template><span class="kt" :class="kind">{{ t('kind.' + kind) }}</span></template>
<script setup>
import { useI18n } from 'vue-i18n'
defineProps({ kind: { type: String, default: 'fact' } })
const { t } = useI18n()
</script>
<style scoped>
.kt { display: inline-flex; align-items: center; gap: 8px; font-size: .84rem; color: var(--mute); } .kt::before { content: ''; width: 10px; height: 10px; border: 1.5px solid var(--brass); flex: none; }
.fact::before { background: var(--brass); } .maker::before { background: linear-gradient(135deg, var(--brass) 50%, transparent 50%); } .typical::before { background: linear-gradient(0deg, var(--brass) 50%, transparent 50%); }
.interpretation::before { border-style: dashed; } .legend::before { border-color: var(--copper); border-radius: 50%; } .fiction::before { border-color: var(--copper); background: var(--copper); border-radius: 50%; } .craft::before { border-color: var(--steel); }
</style>
