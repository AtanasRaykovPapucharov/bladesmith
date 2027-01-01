<template>
  <section class="cb">
    <p class="intro">{{ l(scene.intro) }}</p>
    <component :is="games[scene.game]" :key="round" :config="scene.config" :done="state === 'ok'" @result="onResult" />
    <div v-if="state" class="out" role="status">
      <p><b :class="state">{{ state === 'ok' ? t('challenge.ok') : t('challenge.bad') }}</b> {{ state === 'ok' ? l(scene.after) : message }}</p>
      <div class="rowx"><button v-if="state !== 'ok'" class="btn solid" @click="retry">{{ t('challenge.again') }}</button><button class="btn" :class="{ solid: state === 'ok' }" @click="emit('next')">{{ state === 'ok' ? t('reader.continue') : t('challenge.skip') }}</button></div>
    </div>
  </section>
</template>
<script setup>
import { ref } from 'vue'
import { useContent } from '@/composables/useContent'
import angle from './GameAngle.vue'
import heat from './GameHeat.vue'
import pairs from './GamePairs.vue'
import order from './GameOrder.vue'
import design from './GameDesign.vue'
defineProps({ scene: { type: Object, required: true } }); const emit = defineEmits(['record', 'next'])
const { t, l } = useContent(); const games = { angle, heat, pairs, order, design }
const state = ref(''); const message = ref(''); const round = ref(0); let tries = 0
function onResult ({ ok, text = '' }) { tries++; state.value = ok ? 'ok' : 'bad'; message.value = text; emit('record', ok, tries === 1) }
const retry = () => { state.value = ''; round.value++ }
</script>
<style scoped>.cb { border-block: 1px solid var(--line); padding: 26px 0; } .intro { max-width: 62ch; margin-bottom: 24px; } .out { margin-top: 24px; } .out p { max-width: 62ch; } .ok { color: var(--good); } .bad { color: var(--bad); }</style>
