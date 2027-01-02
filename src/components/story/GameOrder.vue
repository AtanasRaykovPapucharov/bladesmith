<template>
  <div class="go"><p class="small mute">{{ t('challenge.orderHint') }}</p>
    <div><button v-for="i in pool" :key="i" :disabled="seq.includes(i) || sent" :class="{ in: seq.includes(i), ok: sent && seq.indexOf(i) === i, bad: sent && seq.indexOf(i) !== i }" @click="add(i)"><b class="num">{{ seq.includes(i) ? seq.indexOf(i) + 1 : '' }}</b>{{ l(config.steps[i]) }}</button></div>
    <button v-if="seq.length && !sent" class="btn btn-s re" @click="seq = []">{{ t('challenge.orderReset') }}</button></div>
</template>
<script setup>
import { ref } from 'vue'
import { useContent } from '@/composables/useContent'
import { shuffle } from '@/data/quizzes'
const p = defineProps({ config: { type: Object, required: true } }); const emit = defineEmits(['result']); const { t, l } = useContent()
const ids = p.config.steps.map((_, i) => i); let pool = shuffle(ids); while (pool.every((x, i) => x === i)) pool = shuffle(ids)
const seq = ref([]); const sent = ref(false)
function add (i) { seq.value = [...seq.value, i]; if (seq.value.length === ids.length) { sent.value = true; emit('result', { ok: seq.value.every((x, n) => x === n), text: '' }) } }
</script>
<style scoped>.go > div { display: grid; gap: 9px; max-width: 620px; } .go > div button { display: flex; gap: 14px; align-items: center; min-height: 54px; text-align: left; padding: 10px 14px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); font: 400 1.02rem/1.3 var(--sans); cursor: pointer; } button b { width: 30px; height: 30px; flex: none; display: grid; place-items: center; border: 1px solid var(--brass-deep); font: 500 1.05rem var(--serif); } button.in b { background: var(--brass); color: var(--on-brass); } .go > div button:not(:disabled):hover { border-color: var(--brass); } button:disabled { cursor: default; } button.ok { border-color: var(--good); } button.bad { border-color: var(--bad); } .re { margin-top: 14px; }</style>
