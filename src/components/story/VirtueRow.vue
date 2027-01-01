<template>
  <ul class="vr" :class="{ compact }"><li v-for="k in keys" :key="k" :title="t('book.' + k + 'Text')"><q-icon :name="icons[k]" :size="compact ? '18px' : '28px'" /><b class="num">{{ book.virtues[k] }}</b><span>{{ t('book.' + k) }}<small v-if="!compact">{{ t('book.' + k + 'Text') }}</small></span></li></ul>
</template>
<script setup>
import { useI18n } from 'vue-i18n'
import { icons } from '@/icons'
import { useBookStore } from '@/stores/book'
defineProps({ compact: Boolean }); const { t } = useI18n(); const book = useBookStore(); const keys = ['eye', 'hand', 'memory']
</script>
<style scoped>.vr { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; } li { display: grid; grid-template-columns: 32px 46px 1fr; align-items: center; } .q-icon { color: var(--brass); } b { font: 480 1.9rem/1 var(--serif); } small { display: block; color: var(--mute); font-size: .88rem; } .compact { display: flex; gap: 18px; } .compact li { display: flex; gap: 6px; font-size: .9rem; } .compact b { font-size: 1.1rem; } .compact span { color: var(--mute); } @media (max-width: 640px) { .compact span { display: none; } }</style>
