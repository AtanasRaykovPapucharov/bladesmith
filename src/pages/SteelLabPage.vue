<template>
  <q-page class="wrap page-pad">
    <PageHead :title="t('lab.title')" :lede="t('lab.lede')" />
    <div class="ck"><p class="mute small">{{ t('lab.choose') }}</p><div class="chips"><button v-for="s in store.all" :key="s.id" class="chip" :aria-pressed="store.selected.includes(s.id)" :style="store.selected.includes(s.id) ? { background: `var(--s${store.selected.indexOf(s.id) + 1})`, borderColor: 'transparent', color: `var(--on-s${store.selected.indexOf(s.id) + 1})` } : {}" @click="pick(s.id)">{{ s.name }}</button></div></div>
    <section class="section a"><div class="sec-head"><h2>{{ t('lab.props') }}</h2></div><SteelBars :steels="store.chosen" />
      <div class="notes"><div><KindTag kind="typical" /><h4>{{ t('lab.published') }}</h4><p>{{ t('lab.publishedText') }}</p></div><div><KindTag kind="craft" /><h4>{{ t('lab.real') }}</h4><p>{{ t('lab.realText') }}</p></div><div><KindTag kind="fact" /><h4>{{ t('lab.wear') }}</h4><p>{{ t('lab.wearText') }}</p></div></div></section>
    <section class="section"><div class="grid of3"><article v-for="(s, i) in store.chosen" :key="s.id" class="sn" :style="{ borderColor: `var(--s${i + 1})` }"><h3>{{ s.name }}</h3><p class="mute small">{{ l(steelClasses[s.cls]) }}. {{ l(s.origin) }}</p><p>{{ l(s.note) }}</p><p class="mute">{{ t('lab.best') }}: {{ l(s.best).toLowerCase() }}</p></article></div></section>
    <section class="section"><div class="sec-head"><h2>{{ t('lab.comp') }}</h2></div><CompBars :steels="store.chosen" /><p class="caption"><KindTag kind="maker" /> {{ t('lab.compNote') }}</p></section>
    <section class="section"><div class="sec-head"><h2>{{ t('lab.map') }}</h2></div><SteelMap :steels="store.all" :selected="store.selected" @pick="pick" /></section>
    <section class="section split"><div><div class="sec-head"><h2>{{ t('lab.hrcTitle') }}</h2></div><HrcScale /></div><div><div class="sec-head"><h2>{{ t('lab.elements') }}</h2></div><div class="els"><button v-for="e in elements" :key="e.id" :aria-pressed="el === e.id" @click="el = e.id">{{ e.id }}</button></div><h3 class="q-mt-md">{{ l(cur.name) }}</h3><p>{{ l(cur.text) }}</p><p class="mute small">{{ having }}</p></div></section>
    <section class="section"><div class="sec-head"><h2>{{ t('lab.table') }}</h2></div><div class="scroll-x"><table class="tbl" style="min-width: 760px"><thead><tr><th v-for="c in cols" :key="c.k" :class="{ num: c.n }" :aria-sort="by === c.k ? (dir > 0 ? 'ascending' : 'descending') : 'none'"><button class="plain so" @click="sortBy(c.k)">{{ c.t }}<span v-if="by === c.k">{{ dir > 0 ? ' ↑' : ' ↓' }}</span></button></th></tr></thead><tbody><tr v-for="s in sorted" :key="s.id"><td><button class="plain brass" @click="pick(s.id)">{{ s.name }}</button></td><td>{{ l(steelClasses[s.cls]) }}</td><td class="num">{{ s.hrc.join('–') }}</td><td v-for="k in ['edge', 'tough', 'rust']" :key="k" class="num">{{ s.rating[k] === null ? '–' : num(s.rating[k]) }}</td><td class="num">{{ s.sharpen }}</td></tr></tbody></table></div></section>
    <section class="section"><div class="sec-head"><h2>{{ t('lab.micro') }}</h2></div><div class="grid of4"><figure v-for="m in microstructures" :key="m.id"><Pic :src="m.img" :alt="l(m.name)" ratio="4 / 3" :caption="false" /><h3>{{ l(m.name) }}</h3><p class="mute small">{{ l(m.text) }}</p></figure></div><p class="caption">{{ t('lab.microNote') }}</p></section>
    <section class="section"><div class="sec-head"><h2>{{ t('lab.patterns') }}</h2></div><div class="grid of4"><figure v-for="m in damascusPatterns" :key="m.id"><Pic :src="m.img" :alt="l(m.name)" ratio="4 / 3" /><h3>{{ l(m.name) }}</h3><p class="mute small">{{ l(m.text) }}</p></figure></div></section>
  </q-page>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useRoute } from 'vue-router'
import { useContent } from '@/composables/useContent'
import { useSteelStore } from '@/stores/steel'
import { elements, microstructures, steelClasses } from '@/data/steels'
import { damascusPatterns } from '@/data/materials'
import PageHead from '@/components/common/PageHead.vue'
import KindTag from '@/components/common/KindTag.vue'
import Pic from '@/components/common/Pic.vue'
import SteelBars from '@/components/materials/SteelBars.vue'
import SteelMap from '@/components/materials/SteelMap.vue'
import CompBars from '@/components/materials/CompBars.vue'
import HrcScale from '@/components/materials/HrcScale.vue'
const { t, l, num } = useContent(); const $q = useQuasar(); const store = useSteelStore(); const el = ref('Cr')
const want = useRoute().query.s; if (want && store.byId(want) && !store.selected.includes(want)) { if (store.selected.length >= 3) store.toggle(store.selected[2]); store.toggle(want) }
const pick = (id) => { if (!store.toggle(id)) $q.notify(t('lab.full')) }
const cur = computed(() => elements.find(e => e.id === el.value)); const having = computed(() => store.all.filter(s => s.comp[el.value]).sort((a, b) => b.comp[el.value] - a.comp[el.value]).slice(0, 5).map(s => `${s.name} ${num(s.comp[el.value])} %`).join(', '))
const by = ref(''); const dir = ref(1)
const cols = computed(() => [{ k: 'name', t: t('lab.grade') }, { k: 'cls', t: t('lab.cls') }, { k: 'hrc', t: 'HRC', n: 1 }, { k: 'edge', t: t('lab.edge'), n: 1 }, { k: 'tough', t: t('lab.tough'), n: 1 }, { k: 'rust', t: t('lab.rust'), n: 1 }, { k: 'sharpen', t: t('lab.sharpen'), n: 1 }])
const sortBy = (k) => { if (by.value === k) dir.value *= -1; else { by.value = k; dir.value = ['name', 'cls'].includes(k) ? 1 : -1 } }
const key = (s) => by.value === 'hrc' ? s.hrc[1] : s.rating[by.value] !== undefined ? s.rating[by.value] : s[by.value]
const sorted = computed(() => { const r = [...store.all]; if (by.value) r.sort((a, b) => { const [x, y] = [key(a), key(b)]; if (x === null) return 1; if (y === null) return -1; return (typeof x === 'string' ? x.localeCompare(y) : x - y) * dir.value }); return r })
</script>
<style scoped>.ck { position: sticky; top: 64px; z-index: 5; background: var(--bg); padding: 10px 0 14px; border-bottom: 1px solid var(--line-soft); } .ck p { margin-bottom: 8px; } .a { margin-top: 32px; } .notes { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 26px 40px; margin-top: 36px; } .notes h4 { margin: 8px 0 4px; } .notes p { color: var(--mute); font-size: .95rem; } .sn { border-top: 3px solid; padding-top: 14px; } .sn p { margin-bottom: 8px; } .els { display: grid; grid-template-columns: repeat(5, 1fr); gap: 7px; } .els button { aspect-ratio: 1.25; background: var(--surface); border: 1px solid var(--line); color: var(--ink); font: 500 1.35rem var(--serif); cursor: pointer; } .els button:hover { border-color: var(--brass); } .els button[aria-pressed='true'] { background: var(--brass); color: var(--on-brass); } figure { margin: 0; } figure h3 { margin: 10px 0 4px; } .so { font-weight: 500; white-space: nowrap; } .so:hover { color: var(--ink); } @media (max-width: 700px) { .ck { position: static; } }</style>
