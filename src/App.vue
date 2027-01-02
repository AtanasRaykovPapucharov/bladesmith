<template>
  <router-view />
  <ConfirmDialog v-if="question" />
</template>

<script setup>
import { defineAsyncComponent, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useQuasar, useMeta, Lang } from 'quasar'
import langBg from 'quasar/lang/bg.js'
import langEn from 'quasar/lang/en-US.js'
import { useI18n } from 'vue-i18n'
import { loadMessages } from '@/i18n'
import { question } from '@/utils/confirm'
import { useAppStore } from '@/stores/app'

const ConfirmDialog = defineAsyncComponent(() => import('@/components/common/ConfirmDialog.vue'))
const $q = useQuasar(); const route = useRoute()
const app = useAppStore()
const { locale, t, te } = useI18n({ useScope: 'global' })

watch(() => app.lang, async (v) => {
  await loadMessages(v)
  if (v !== app.lang) return // switched again while loading
  locale.value = v
  Lang.set(v === 'bg' ? langBg : langEn)
  document.documentElement.lang = v
}, { immediate: true })

watch(() => app.theme, (v) => $q.dark.set(v === 'auto' ? 'auto' : v === 'dark'), { immediate: true })
// public/theme.js paints <html> before the app starts; from here on it follows the real theme.
watch(() => $q.dark.isActive, (dark) => {
  const html = document.documentElement.style
  html.background = dark ? '#15120f' : '#e7e6e1'; html.colorScheme = dark ? 'dark' : 'light'
}, { immediate: true })

// Pages about one thing (an article, a knife) set their own title with useMeta; the template is shared.
useMeta(() => {
  const name = t('app.title'); const key = `nav.${String(route.name)}`
  return {
    title: route.name && route.name !== 'home' && te(key) ? t(key) : name,
    titleTemplate: (x) => x === name ? x : `${x} | ${name}`
  }
})
</script>
