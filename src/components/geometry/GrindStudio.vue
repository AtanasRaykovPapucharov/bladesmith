<template>
  <div><div class="st"><div v-for="(s, n) in [a, b]" :key="n" class="c"><FilterSelect :model-value="s.g" :label="t(n ? 'geo.compareB' : 'geo.compareA')" :options="opts" all-label="—" @update:model-value="v => v && (s.g = v)" /><GrindSvg :grind="s.g" v-bind="dims" :h="250" :w="190" :xk="3" :label="l(grindInfo[s.g].name)" /><h3>{{ l(grindInfo[s.g].name) }}</h3><p>{{ l(grindInfo[s.g].text) }}</p><dl class="dl"><dt>{{ t('geo.good') }}</dt><dd>{{ l(grindInfo[s.g].good) }}</dd><dt>{{ t('geo.weak') }}</dt><dd>{{ l(grindInfo[s.g].weak) }}</dd><dt>{{ t('geo.behind') }}</dt><dd class="num">{{ num(thicknessAt(s.g, 5, dims), { maximumFractionDigits: 2 }) }} {{ t('common.mm') }}</dd><dt>{{ t('geo.area') }}</dt><dd class="num">{{ num(sectionArea(s.g, dims), { maximumFractionDigits: 0 }) }} {{ t('common.mm') }}²</dd><dt>{{ t('geo.usedOn') }}</dt><dd>{{ knives.filter(k => k.grind === s.g).slice(0, 4).map(k => l(k.name)).join(', ') }}</dd></dl></div></div>
    <div class="ct"><label v-for="r in ranges" :key="r.k"><span>{{ t('geo.' + r.k) }}<b class="num">{{ num(dims[r.k]) }}{{ r.u === '°' ? '°' : ' ' + t('common.mm') }}</b></span><input v-model.number="dims[r.k]" type="range" :min="r.min" :max="r.max" :step="r.s"></label></div>
    <p class="caption">{{ t('geo.notScale', { n: 3 }) }} {{ t('geo.force') }}</p></div>
</template>
<script setup>
import { computed, reactive } from 'vue'
import { useContent } from '@/composables/useContent'
import { grindInfo } from '@/data/geometry'
import { knives } from '@/data/knives'
import { grinds, sectionArea, thicknessAt } from '@/utils/geometry'
import FilterSelect from '@/components/common/FilterSelect.vue'
import GrindSvg from '@/components/common/GrindSvg.vue'
const { t, l, num } = useContent(); const a = reactive({ g: 'flat' }); const b = reactive({ g: 'scandi' }); const dims = reactive({ thickness: 4, height: 28, angle: 20 })
const opts = computed(() => grinds.map(g => ({ value: g, label: l(grindInfo[g].name) }))); const ranges = [{ k: 'thickness', min: 1.5, max: 6, s: 0.1 }, { k: 'height', min: 15, max: 50, s: 1 }, { k: 'angle', min: 8, max: 35, s: 1, u: '°' }]
</script>
<style scoped>.st { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(20px, 5vw, 64px); } .c > svg { max-width: 300px; margin: 18px auto; } .c h3 { margin-bottom: 6px; } .c dl { margin-top: 14px; } .ct { position: sticky; bottom: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; padding: 18px 0 14px; margin-top: 26px; background: var(--bg); border-top: 1px solid var(--line); } label span { display: flex; justify-content: space-between; gap: 10px; color: var(--mute); font-size: .92rem; } label b { color: var(--ink); } input { width: 100%; height: 34px; accent-color: var(--brass); } @media (max-width: 700px) { .ct { position: static; grid-template-columns: 1fr; gap: 8px; } .st { gap: 18px; } .c { font-size: .93rem; } .c :deep(.dl) { grid-template-columns: 1fr; } .c :deep(dd) { border: 0; padding-top: 0; } }</style>
