<template>
  <header class="ph">
    <router-link v-if="back" :to="back" class="bk"><q-icon :name="icons.back" /> {{ backLabel || t('common.back') }}</router-link>
    <div class="rowx between top"><h1>{{ title }}</h1><div class="rowx"><slot name="actions" /></div></div>
    <p v-if="lede" class="lede">{{ lede }}</p>
    <slot />
  </header>
</template>

<script setup>
import { useMeta } from 'quasar'
import { useI18n } from 'vue-i18n'
import { icons } from '@/icons'
const p = defineProps({ title: String, lede: String, back: String, backLabel: String })
const { t } = useI18n()
useMeta(() => ({ title: p.title }))
</script>

<style scoped>
.ph { margin-bottom: clamp(26px, 4vw, 44px); } .top { align-items: flex-end; } .bk { display: inline-flex; gap: 6px; align-items: center; margin-bottom: 14px; text-decoration: none; font-size: .94rem; } h1 { max-width: 20ch; }
@media (min-width: 700px) { .top { flex-wrap: nowrap; gap: 32px; } .top > .rowx { flex: none; } }
</style>
