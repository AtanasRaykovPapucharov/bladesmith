<template>
  <div><p class="small mute">{{ t('challenge.pairsLeft') }}</p>
    <div class="gp"><div><button v-for="i in left" :key="i" :disabled="won.includes(i)" :aria-pressed="sel === i" :class="{ won: won.includes(i) }" @click="sel = i; note = ''">{{ l(config.pairs[i][0]) }}</button></div><div><button v-for="i in right" :key="i" :disabled="won.includes(i) || sel === null" :class="{ won: won.includes(i), bad: bad === i }" @click="pick(i)">{{ l(config.pairs[i][1]) }}</button></div></div>
    <p v-if="note" class="nt" role="status">{{ note }}</p></div>
</template>
<script setup>
import { ref } from 'vue'
import { useContent } from '@/composables/useContent'
import { shuffle } from '@/data/quizzes'
const p = defineProps({ config: { type: Object, required: true } }); const emit = defineEmits(['result']); const { t, l } = useContent()
const ids = p.config.pairs.map((_, i) => i); const left = shuffle(ids); const right = shuffle(ids); const sel = ref(null); const won = ref([]); const bad = ref(null); const note = ref(''); let misses = 0
function pick (i) {
  if (i === sel.value) { won.value.push(i); note.value = ''; bad.value = null; sel.value = null; if (won.value.length === ids.length) emit('result', { ok: misses <= 2, text: t('challenge.pairWrong') }) } else { misses++; bad.value = i; note.value = t('challenge.pairWrong') }
}
</script>
<style scoped>.gp { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 26px; } .gp > div { display: grid; gap: 9px; grid-auto-rows: 1fr; } button { min-height: 58px; text-align: left; padding: 10px 14px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); font: 400 1rem/1.3 var(--sans); cursor: pointer; } button:not(:disabled):hover { border-color: var(--brass); } button[aria-pressed='true'] { background: var(--brass); color: var(--on-brass); border-color: var(--brass); } button:disabled { cursor: default; } button.won { border-color: var(--good); color: var(--mute); box-shadow: inset 4px 0 0 var(--good); } button.bad { border-color: var(--bad); } .nt { margin-top: 12px; color: var(--bad); } @media (max-width: 520px) { .gp { gap: 10px; } button { font-size: .9rem; padding: 9px 10px; } }</style>
