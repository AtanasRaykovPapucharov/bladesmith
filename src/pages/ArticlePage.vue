<template>
  <q-page v-if="a" class="wrap page-pad">
    <PageHead :title="l(a.title)" back="/encyclopedia" :back-label="t('enc.title')"><div class="q-mt-md"><KindTag :kind="a.kind" /></div></PageHead>
    <div class="split">
      <div class="body"><p class="intro">{{ l(a.intro) }}</p><p v-for="(par, n) in a.body" :key="n">{{ l(par) }}</p>
        <div class="fx"><h4>{{ t('enc.facts') }}</h4><p v-for="(f, n) in a.facts" :key="n">{{ l(f) }}</p></div>
        <template v-if="a.diagram"><HeatCurve v-if="a.diagram === 'heat'" /><HrcScale v-else-if="a.diagram === 'hrc'" /><div v-else-if="a.diagram === 'grinds' || a.diagram === 'edge'" class="gr"><figure v-for="g in grinds" :key="g"><GrindSvg :grind="g" :label="l(grindInfo[g].name)" /><figcaption class="caption">{{ l(grindInfo[g].name) }}</figcaption></figure></div>
          <div v-else-if="a.diagram === 'profiles'" class="pf"><figure v-for="(shape, name) in profiles" :key="name"><svg viewBox="-4 -4 300 100"><path :d="shape.d" /></svg><figcaption class="caption">{{ l(vocab.profile[name]) }}</figcaption></figure></div>
          <div v-else class="pf"><figure v-for="x in tangs" :key="x.id"><svg viewBox="0 0 194 96"><path :d="handles.scales" class="o" /><path :d="x.d" /></svg><figcaption class="caption">{{ l(x.name) }}</figcaption></figure></div></template>
      </div>
      <aside><Pic :src="a.img" :alt="l(a.title)" />
        <div v-for="r in rel" :key="r.key" class="rl"><h4>{{ t(r.key) }}</h4><router-link v-for="x in r.items" :key="x.id" :to="'/encyclopedia/' + x.id">{{ l(x.title) }}</router-link></div>
        <div class="rl rf"><h4>{{ t('enc.refs') }}</h4><template v-for="ref in a.refs" :key="ref"><a v-if="references[ref].url" :href="references[ref].url" target="_blank" rel="noopener">{{ references[ref].name }}</a><span v-else>{{ references[ref].name }}</span></template><span v-if="!a.refs.length" class="mute">{{ t('enc.noRefs') }}</span></div></aside>
    </div>
    <section v-if="knives.length" class="section"><div class="sec-head"><h2>{{ t('enc.relKnives') }}</h2></div><div class="grid g4"><KnifeTile v-for="k in knives" :key="k.id" :knife="k" /></div></section>
    <nav class="pn"><router-link v-if="prev" :to="'/encyclopedia/' + prev.id"><small>{{ t('common.prev') }}</small>{{ l(prev.title) }}</router-link><router-link v-if="next" :to="'/encyclopedia/' + next.id" class="nx"><small>{{ t('common.next') }}</small>{{ l(next.title) }}</router-link></nav>
  </q-page>
  <q-page v-else class="wrap page-pad"><EmptyState page :text="t('enc.notFound')"><router-link class="btn" to="/encyclopedia">{{ t('enc.title') }}</router-link></EmptyState></q-page>
</template>
<script setup>
import { computed } from 'vue'
import { useContent } from '@/composables/useContent'
import { useUserStore } from '@/stores/user'
import { articles, articleById } from '@/data/encyclopedia'
import { references } from '@/data/culture/references'
import { knifeById, vocab } from '@/data/knives'
import { grindInfo, tangs } from '@/data/geometry'
import { grinds, handles, profiles } from '@/utils/geometry'
import PageHead from '@/components/common/PageHead.vue'
import KindTag from '@/components/common/KindTag.vue'
import Pic from '@/components/common/Pic.vue'
import KnifeTile from '@/components/common/KnifeTile.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import GrindSvg from '@/components/common/GrindSvg.vue'
import HeatCurve from '@/components/materials/HeatCurve.vue'
import HrcScale from '@/components/materials/HrcScale.vue'
const p = defineProps({ id: String }); const { t, l } = useContent(); const a = articleById[p.id]
if (a) useUserStore().markSeen('articles', a.id)
const i = articles.indexOf(a); const prev = articles[i - 1]; const next = articles[i + 1]
const knives = (a?.knives || []).map(x => knifeById[x])
const rel = computed(() => { const r = (a?.rel || []).map(x => articleById[x]); return [['enc.relTech', ['craft', 'tools', 'blade']], ['enc.relMat', ['materials', 'handle']], ['enc.relTrad', ['history']]].map(([key, s]) => ({ key, items: r.filter(x => s.includes(x.section)) })).filter(x => x.items.length) })
</script>
<style scoped>.body { font-size: 1.07rem; line-height: 1.68; } .body > p { max-width: 64ch; } .intro { font: 420 1.42rem/1.42 var(--serif); text-wrap: pretty; margin-bottom: 1em; } .fx { margin: 30px 0; padding: 18px 0; border-block: 1px solid var(--line); } .fx h4 { color: var(--brass); margin-bottom: 6px; } .rl { margin-top: 24px; } .rl h4 { margin-bottom: 6px; } .rl a, .rl span { display: block; padding: 5px 0; line-height: 1.38; } .rf { font-size: .93rem; } figure { margin: 0; } .gr { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 16px; } .pf { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 20px; } .pf path { fill: color-mix(in srgb, var(--steel) 30%, transparent); stroke: var(--ink); stroke-width: 1.3; } .pf .o { fill: none; stroke: var(--brass-deep); stroke-dasharray: 5 4; }
.pn { display: flex; justify-content: space-between; gap: 20px; margin-top: 64px; border-top: 1px solid var(--line); padding-top: 18px; font: 480 1.15rem var(--serif); } .pn a { text-decoration: none; } .pn small { display: block; font: 400 .86rem var(--sans); color: var(--mute); } .nx { text-align: right; margin-left: auto; }</style>
