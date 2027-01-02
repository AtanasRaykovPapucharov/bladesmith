<template>
  <q-page class="wrap page-pad">
    <PageHead :title="t('cmp.title')" :lede="t('cmp.lede')" />
    <TabBar v-model="tab" :tabs="[{ id: 'identify', label: t('cmp.identify') }, { id: 'compare', label: `${t('cmp.compare')} (${store.compare.length})` }]" />
    <div v-if="tab === 'identify'" class="id">
      <div><p class="mute">{{ t('cmp.identifyHint') }}</p><FilterSelect v-for="x in traits" :key="x.key" v-model="pick[x.key]" :label="t('cat.' + x.label)" :options="voc(vocab[x.key])" class="q-mb-md" /><div v-if="profiles[pick.profile]" class="pv"><svg viewBox="-4 -4 300 100"><path :d="profiles[pick.profile].d" /></svg></div><button v-if="chosen.length" class="btn btn-s" @click="clear">{{ t('common.clear') }}</button></div>
      <div><EmptyState v-if="!chosen.length" :text="t('cmp.start')" /><ul v-else class="list-rule"><li v-for="h in hits" :key="h.k.id"><router-link :to="'/catalogue/' + h.k.id" class="ht"><img v-bind="pic(h.k.img, '240px')" alt=""><span><b>{{ l(h.k.name) }}</b><small>{{ l(h.k.origin) }}, {{ l(h.k.period) }}</small><small class="brass">{{ t('cmp.match', { n: h.n, m: chosen.length }) }}</small></span><ProgressLine :value="h.n / chosen.length * 100" :label="t('cmp.match', { n: h.n, m: chosen.length })" /></router-link></li></ul></div>
    </div>
    <div v-else>
      <div class="rowx q-mb-lg"><FilterSelect v-if="store.compare.length < 3" :model-value="''" :label="t('cmp.add')" all-label="…" :options="addable" style="max-width: 320px" @update:model-value="v => v && store.toggleCompare(v)" /></div>
      <EmptyState v-if="!items.length" :text="t('cmp.empty')"><router-link class="btn" to="/catalogue">{{ t('cat.title') }}</router-link></EmptyState>
      <template v-else><div class="scroll-x"><table class="ct" :style="{ minWidth: 150 + items.length * 210 + 'px' }"><thead><tr><td /><th v-for="k in items" scope="col" :key="k.id"><img v-bind="pic(k.img, '240px')" alt=""><router-link :to="'/catalogue/' + k.id">{{ l(k.name) }}</router-link><button class="iconbtn" :aria-label="t('cat.uncmp')" @click="store.toggleCompare(k.id)"><q-icon :name="icons.close" /></button></th></tr></thead><tbody>
        <tr><th>{{ t('cat.profile') }}</th><td v-for="k in items" :key="k.id"><svg viewBox="-4 -4 300 100"><path :d="profiles[k.profile].d" /></svg>{{ l(vocab.profile[k.profile]) }}</td></tr>
        <tr><th>{{ t('cat.grind') }}</th><td v-for="k in items" :key="k.id"><GrindSvg v-if="k.grind !== 'knapped'" :grind="k.grind" :thickness="k.spine[1]" :xk="2.2" style="max-width: 84px" />{{ l(vocab.grind[k.grind]) }}</td></tr>
        <tr v-for="r in rows" :key="r[0]" :class="{ diff: differs(r[1]) }"><th>{{ t('cat.' + r[0]) }}</th><td v-for="k in items" :key="k.id">{{ r[1](k) }}</td></tr></tbody></table></div>
      <h2 class="q-mt-xl">{{ t('cmp.scale') }}</h2><p class="mute">{{ t('cmp.scaleNote') }}</p>
      <div v-for="(k, i) in items" :key="k.id" class="sc"><span>{{ l(k.name) }}</span><div class="tk"><i :style="{ left: k.blade[0] / maxL * 100 + '%', width: Math.max(1, (k.blade[1] - k.blade[0]) / maxL * 100) + '%', background: `var(--s${i + 1})` }" /></div><span class="num">{{ k.blade[0] }}–{{ k.blade[1] }} {{ t('common.mm') }}</span></div></template>
    </div>
  </q-page>
</template>
<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { icons } from '@/icons'
import { pic } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { useKnivesStore } from '@/stores/knives'
import { vocab } from '@/data/knives'
import { profiles } from '@/utils/geometry'
import PageHead from '@/components/common/PageHead.vue'
import TabBar from '@/components/common/TabBar.vue'
import FilterSelect from '@/components/common/FilterSelect.vue'
import GrindSvg from '@/components/common/GrindSvg.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import ProgressLine from '@/components/common/ProgressLine.vue'
const { t, l } = useContent(); const store = useKnivesStore(); const tab = ref(useRoute().query.tab === 'compare' ? 'compare' : 'identify')
const traits = [['profile', 'profile'], ['grind', 'grind'], ['handle', 'handleType'], ['construction', 'construction'], ['steel', 'steelFamily'], ['region', 'region'], ['use', 'use']].map(([key, label]) => ({ key, label }))
const pick = reactive(Object.fromEntries(traits.map(x => [x.key, '']))); const clear = () => traits.forEach(x => { pick[x.key] = '' })
const voc = (o) => Object.entries(o).map(([value, v]) => ({ value, label: l(v) }))
const chosen = computed(() => traits.map(x => x.key).filter(k => pick[k]))
const hits = computed(() => store.all.map(k => ({ k, n: chosen.value.filter(c => k[c] === pick[c]).length })).filter(h => h.n).sort((a, b) => b.n - a.n).slice(0, 8))
const items = computed(() => store.compared); const maxL = computed(() => Math.max(...items.value.map(k => k.blade[1])) * 1.05)
const addable = computed(() => store.all.filter(k => !store.compare.includes(k.id)).map(k => ({ value: k.id, label: l(k.name) })))
const rows = [['status', k => l(vocab.status[k.status])], ['origin', k => l(k.origin)], ['period', k => l(k.period)], ['blade', k => k.blade.join('–') + ' ' + t('common.mm')], ['spine', k => k.spine.join('–') + ' ' + t('common.mm')], ['steel', k => l(k.steelText)], ['handle', k => l(k.handleText)], ['handleType', k => l(vocab.handle[k.handle])], ['construction', k => l(vocab.construction[k.construction])], ['use', k => l(vocab.use[k.use])], ['design', k => l(k.design)]]
const differs = (f) => new Set(items.value.map(f)).size > 1
</script>
<style scoped>.id { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: clamp(24px, 5vw, 60px); } .pv path, .ct path { fill: color-mix(in srgb, var(--steel) 26%, transparent); stroke: var(--ink); stroke-width: 1.4; } .ht { display: grid; grid-template-columns: 110px 1fr 120px; gap: 18px; align-items: center; color: inherit; text-decoration: none; } .ht img { width: 110px; height: 72px; object-fit: cover; } .ht b { display: block; font: 480 1.2rem var(--serif); } .ht:hover b { color: var(--brass); } .ht small { display: block; color: var(--mute); } .ht small.brass { color: var(--brass); }
.ct { width: 100%; border-collapse: collapse; table-layout: fixed; } .ct th:first-child { width: 150px; } .ct tbody th { text-align: left; font-weight: 400; color: var(--mute); font-size: .92rem; } .ct th, .ct td { padding: 12px 16px 12px 0; border-bottom: 1px solid var(--line-soft); vertical-align: top; } .ct thead th { position: relative; text-align: left; font: 480 1.2rem var(--serif); } .ct thead a { color: var(--ink); text-decoration: none; } .ct thead img { width: 100%; aspect-ratio: 16/10; object-fit: cover; margin-bottom: 10px; } .ct thead .iconbtn { position: absolute; top: 18px; right: 22px; background: rgba(14,11,9,.66); color: #e5d8bf; } .ct svg { max-width: 190px; display: block; margin-bottom: 6px; } .diff td { color: var(--ink); } tr:not(.diff) td { color: var(--mute); }
.sc { display: grid; grid-template-columns: 170px 1fr 110px; gap: 18px; align-items: center; padding: 9px 0; } .tk { position: relative; height: 12px; background: var(--line-soft); } .tk i { position: absolute; top: 0; bottom: 0; border-radius: 4px; } .sc .num { text-align: right; color: var(--mute); font-size: .92rem; }
@media (max-width: 800px) { .id { grid-template-columns: minmax(0, 1fr); } .ht { grid-template-columns: 90px 1fr; } .ht .pl { grid-column: 1 / -1; } .ht img { width: 90px; height: 62px; } .sc { grid-template-columns: 1fr auto; } .tk { grid-column: 1 / -1; grid-row: 2; } }</style>
