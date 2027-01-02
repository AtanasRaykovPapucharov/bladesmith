<template>
  <div class="gd"><fieldset v-for="(s, i) in config.slots" :key="i" :disabled="sent"><legend>{{ l(s.label) }}</legend><label v-for="(o, n) in s.options" :key="n" :class="{ on: pick[i] === n }"><input v-model="pick[i]" type="radio" :name="'slot' + i" :value="n">{{ l(o[0]) }}</label></fieldset>
    <button v-if="!sent" class="btn solid" :disabled="pick.some(x => x === null)" @click="check">{{ t('challenge.check') }}</button>
    <p v-else class="sc">{{ t('challenge.designScore') }}: <b class="num">{{ score }} / {{ config.slots.length * 2 }}</b></p></div>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useContent } from '@/composables/useContent'
const p = defineProps({ config: { type: Object, required: true } }); const emit = defineEmits(['result']); const { t, l } = useContent()
const pick = ref(p.config.slots.map(() => null)); const sent = ref(false)
const score = computed(() => pick.value.reduce((a, n, i) => a + (n === null ? 0 : p.config.slots[i].options[n][1]), 0))
function check () { sent.value = true; emit('result', { ok: score.value >= p.config.pass, text: t('challenge.designBad') }) }
</script>
<style scoped>.gd { display: grid; gap: 20px; } fieldset { border: 0; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 9px; min-width: 0; } legend { font: 480 1.12rem var(--serif); margin-bottom: 9px; padding: 0; } label { position: relative; flex: 1 1 190px; min-height: 54px; display: flex; align-items: center; padding: 10px 14px; border: 1px solid var(--line); background: var(--surface); cursor: pointer; line-height: 1.3; } label:hover { border-color: var(--brass); } label.on { background: var(--brass); color: var(--on-brass); border-color: var(--brass); } label:focus-within { outline: 2px solid var(--brass); outline-offset: 2px; } input { position: absolute; opacity: 0; } .btn { justify-self: start; } .sc b { font: 480 1.5rem var(--serif); margin-left: 6px; }</style>
