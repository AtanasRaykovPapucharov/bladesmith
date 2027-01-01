<template>
  <div v-if="error" class="wrap page-pad"><h1>{{ t('common.loadError') }}</h1><button class="btn solid q-mt-lg" @click="reload">{{ t('common.retry') }}</button></div>
  <slot v-else />
</template>

<script setup>
import { ref, onErrorCaptured, onBeforeUnmount, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n(); const error = ref(null); const route = useRoute()
onErrorCaptured((e) => { console.error(e); error.value = e; return false })
const off = useRouter().onError((e) => { console.error(e); error.value = e })
onBeforeUnmount(off)
watch(() => route.fullPath, () => { error.value = null })
const reload = () => { error.value = null }
</script>
