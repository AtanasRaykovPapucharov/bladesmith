<template>
  <router-view />
</template>

<script setup>
import { watch } from 'vue'
import { useQuasar, useMeta, Lang } from 'quasar'
import langBg from 'quasar/lang/bg.js'
import langEn from 'quasar/lang/en-US.js'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/app'

const $q = useQuasar()
const app = useAppStore()
const { locale, t } = useI18n({ useScope: 'global' })

watch(() => app.lang, (v) => {
  locale.value = v
  Lang.set(v === 'bg' ? langBg : langEn)
  document.documentElement.lang = v
}, { immediate: true })

watch(() => app.theme, (v) => $q.dark.set(v === 'auto' ? 'auto' : v === 'dark'), { immediate: true })

useMeta(() => ({ title: t('app.title') }))
</script>
