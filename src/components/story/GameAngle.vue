<template>
  <div class="ga">
    <svg viewBox="0 0 460 230" role="img" :aria-label="`${t('challenge.angle')} ${val}°`">
      <template v-if="config.mode === 'core'">
        <path d="M70 200 L120 60 L330 60 L300 205 Z" fill="var(--raised)" stroke="var(--steel)" stroke-width="1.5" /><path d="M150 62 L140 200 M195 62 L192 203 M245 62 L240 204 M290 62 L275 204" stroke="var(--steel)" opacity=".45" fill="none" />
        <g :transform="`rotate(${val - 90} 330 60)`"><path d="M330 60 L330 -40" stroke="var(--brass)" stroke-width="5" stroke-linecap="round" /><path d="M318 -30 L342 -30 L342 -52 L318 -52 Z" fill="var(--copper)" transform="translate(0 32)" /></g>
        <path :d="arc(330, 60, 46, -90 + (val - 90), 102)" fill="none" stroke="var(--brass)" stroke-width="1.4" />
      </template>
      <template v-else>
        <rect x="30" y="160" width="400" height="36" fill="var(--copper)" opacity=".55" /><path d="M30 160h400" stroke="var(--copper)" stroke-width="1.5" />
        <g :transform="`rotate(${-val} 120 160)`"><path d="M120 160 L150 146 L380 140 L380 160 Z" fill="var(--steel)" stroke="var(--ink)" stroke-width="1" /></g>
        <path :d="arc(120, 160, 130, -val, 0)" fill="none" stroke="var(--brass)" stroke-width="1.6" />
      </template>
      <text x="448" y="40" text-anchor="end" class="big">{{ val }}°</text>
    </svg>
    <label>{{ t('challenge.angle') }}<input v-model.number="val" type="range" :min="config.min" :max="config.max" step="1" :disabled="sent"></label>
    <button v-if="!sent" class="btn solid" @click="check">{{ t('challenge.check') }}</button>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
const p = defineProps({ config: { type: Object, required: true } }); const emit = defineEmits(['result']); const { t } = useI18n()
const val = ref(p.config.start); const sent = ref(false)
const arc = (x, y, r, a, b) => { const q = (d) => [x + r * Math.cos(d * Math.PI / 180), y + r * Math.sin(d * Math.PI / 180)]; const [s, e] = [q(a), q(b)]; return `M${s} A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} 1 ${e}` }
function check () { const d = val.value - p.config.target; sent.value = true; emit('result', { ok: Math.abs(d) <= p.config.tol, text: t(d < 0 ? 'challenge.angleLow' : 'challenge.angleHigh') }) }
</script>
<style scoped>svg { width: 100%; max-width: 560px; display: block; margin-bottom: 14px; overflow: hidden; } .big { font: 480 40px var(--serif); fill: var(--ink); } label { display: block; max-width: 560px; color: var(--mute); font-size: .92rem; margin-bottom: 18px; } input { width: 100%; height: 36px; accent-color: var(--brass); }</style>
