<template>
  <div class="gh">
    <div class="rod" :style="{ '--c': color, '--g': glow }"><i /></div>
    <div class="scale"><span class="win" :style="{ left: pct(config.lo) + '%', width: pct(config.hi) - pct(config.lo) + '%', opacity: sent ? 1 : 0 }" /><span class="fill" :style="{ width: pct(temp) + '%' }" /></div>
    <p class="read num" aria-live="off">{{ t('challenge.temp') }}: <b>{{ Math.round(temp) }} {{ config.unit }}</b></p>
    <div class="rowx"><button v-if="!on && !sent" class="btn solid" @click="start">{{ t('challenge.heatStart') }}</button><button v-if="on" ref="stopBtn" class="btn solid" @click="stop">{{ t('challenge.heatStop') }}</button><label v-if="!sent" class="small mute"><input v-model="slow" type="checkbox"> {{ t('challenge.slow') }}</label></div>
  </div>
</template>
<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { useI18n } from 'vue-i18n'
const p = defineProps({ config: { type: Object, required: true } }); const emit = defineEmits(['result']); const { t } = useI18n()
const temp = ref(p.config.min); const on = ref(false); const sent = ref(false); const slow = ref(false); const stopBtn = ref(null); let raf; let last
const pct = (v) => Math.max(0, Math.min(100, (v - p.config.min) / (p.config.max - p.config.min) * 100))
// Blackbody-like colours for forging heat, oxide colours for tempering.
const stops = p.config.temper ? [[20, 150, 152, 155], [170, 176, 168, 140], [205, 214, 176, 84], [240, 178, 112, 52], [280, 118, 70, 120], [330, 62, 92, 158], [420, 92, 104, 112]] : [[20, 44, 40, 38], [700, 92, 18, 8], [850, 176, 40, 10], [1000, 240, 96, 20], [1120, 255, 158, 52], [1300, 255, 232, 168]]
const color = computed(() => { let i = 0; while (i < stops.length - 2 && temp.value > stops[i + 1][0]) i++; const [a, b] = [stops[i], stops[i + 1]]; const k = Math.max(0, Math.min(1, (temp.value - a[0]) / (b[0] - a[0]))); return `rgb(${[1, 2, 3].map(n => Math.round(a[n] + (b[n] - a[n]) * k)).join(',')})` })
const glow = computed(() => p.config.temper ? 0 : Math.max(0, (temp.value - 650) / 650))
function tick (now) {
  const dt = Math.min(60, now - last) / 1000; last = now
  const span = p.config.max - p.config.min
  temp.value += span * dt * (slow.value ? 0.07 : 0.15) * (p.config.speed || 1) * (0.75 + 0.5 * Math.sin(now / 420))
  if (temp.value >= p.config.max) { temp.value = p.config.max; stop(); return }
  raf = requestAnimationFrame(tick)
}
async function start () { on.value = true; last = performance.now(); raf = requestAnimationFrame(tick); await nextTick(); stopBtn.value?.focus() }
function stop () { cancelAnimationFrame(raf); on.value = false; sent.value = true; const ok = temp.value >= p.config.lo && temp.value <= p.config.hi; emit('result', { ok, text: t(temp.value < p.config.lo ? 'challenge.heatLow' : 'challenge.heatHigh') }) }
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>
<style scoped>.rod { height: 110px; display: grid; place-items: center; background: #0d0a08; margin-bottom: 14px; max-width: 620px; } .rod i { width: 76%; height: 24px; background: linear-gradient(rgba(255,255,255,.18), transparent 40%, rgba(0,0,0,.35)), var(--c); box-shadow: 0 0 calc(70px * var(--g)) calc(8px * var(--g)) var(--c); clip-path: none; } .scale { position: relative; height: 12px; background: var(--line-soft); max-width: 620px; } .scale span { position: absolute; top: 0; bottom: 0; } .fill { background: var(--copper); left: 0; } .win { border-inline: 2px solid var(--good); background: color-mix(in srgb, var(--good) 45%, transparent); z-index: 1; top: -5px !important; bottom: -5px !important; } .read { margin: 12px 0 18px; } .read b { font: 480 1.6rem var(--serif); margin-left: 6px; } label { display: inline-flex; gap: 8px; align-items: center; } input { accent-color: var(--brass); width: 18px; height: 18px; }</style>
