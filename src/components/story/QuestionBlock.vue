<template>
  <div class="qb">
    <div v-if="media" class="media"><slot name="media" /></div>
    <p class="q">{{ l(q.q) }}</p>
    <div class="ops" role="group" :aria-label="l(q.q)">
      <button v-for="(o, i) in q.options" :key="i" :disabled="picked !== null" :class="{ right: picked !== null && i === q.a, wrong: picked === i && i !== q.a }" @click="pick(i)"><span>{{ l(o) }}</span><q-icon v-if="picked !== null && (i === q.a || i === picked)" :name="i === q.a ? icons.check : icons.close" /></button>
    </div>
    <p v-if="picked !== null" class="why" role="status"><b>{{ picked === q.a ? t('quiz.right') : t('quiz.wrong') }}</b> {{ l(q.why) }}</p>
  </div>
</template>
<script setup>
import { ref, watch } from 'vue'
import { icons } from '@/icons'
import { useContent } from '@/composables/useContent'
const p = defineProps({ q: { type: Object, required: true }, media: Boolean }); const emit = defineEmits(['answer'])
const { t, l } = useContent(); const picked = ref(null)
watch(() => p.q, () => { picked.value = null })
const pick = (i) => { picked.value = i; emit('answer', i === p.q.a, i) }
</script>
<style scoped>
.q { font: 480 1.4rem/1.28 var(--serif); margin: 0 0 18px; text-wrap: balance; } .media { margin-bottom: 20px; } .ops { display: grid; gap: 9px; }
button { display: flex; justify-content: space-between; align-items: center; gap: 14px; min-height: 50px; text-align: left; padding: 11px 16px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); font: 400 1.02rem/1.35 var(--sans); cursor: pointer; } button:not(:disabled):hover { border-color: var(--brass); background: var(--raised); } button:disabled { cursor: default; color: var(--mute); } button.right { border-color: var(--good); color: var(--ink); box-shadow: inset 4px 0 0 var(--good); } button.right .q-icon { color: var(--good); } button.wrong { border-color: var(--bad); box-shadow: inset 4px 0 0 var(--bad); } button.wrong .q-icon { color: var(--bad); }
.why { margin: 18px 0 0; max-width: 62ch; }
</style>
