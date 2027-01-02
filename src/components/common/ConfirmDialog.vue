<template>
  <q-dialog v-model="open" @hide="question = null">
    <q-card class="cf" role="alertdialog" aria-labelledby="cf-t" aria-describedby="cf-m">
      <h2 id="cf-t">{{ q.title }}</h2>
      <p id="cf-m" class="mute">{{ q.message }}</p>
      <div class="rowx"><button class="btn" autofocus @click="open = false">{{ t('common.cancel') }}</button><button class="btn" :class="q.danger ? 'danger' : 'solid'" @click="yes">{{ q.ok }}</button></div>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { question } from '@/utils/confirm'
const { t } = useI18n(); const open = ref(true); const q = question.value
const yes = () => { open.value = false; q.onOk() }
</script>
<style scoped>.cf { width: 460px; max-width: 94vw; padding: 26px 28px 24px; } h2 { font-size: 1.45rem; margin-bottom: 12px; } .rowx { justify-content: flex-end; margin-top: 24px; }</style>
