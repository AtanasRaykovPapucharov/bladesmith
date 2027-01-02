<template><main class="nf"><BrandMark /><h1>{{ t('err.title') }}</h1><p class="lede">{{ t('err.text') }}</p><router-link class="btn solid" to="/">{{ t('err.home') }}</router-link></main></template>
<script setup>
import { useI18n } from 'vue-i18n'
import BrandMark from '@/components/common/BrandMark.vue'
const { t } = useI18n()
</script>
<style scoped>.nf { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; padding: 24px; text-align: center; }</style>
