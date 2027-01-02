<template>
  <q-page v-if="k">
    <div class="ban"><img :src="image(k.img)" :alt="l(k.name)"><span class="caption">{{ t('common.render') }}</span></div>
    <div class="wrap page-pad">
      <PageHead :title="l(k.name)" back="/catalogue" :back-label="t('cat.title')" :lede="l(k.design)"><template #actions><button class="btn btn-s" :aria-pressed="store.isFavourite(k.id)" @click="store.toggleFavourite(k.id)"><q-icon :name="store.isFavourite(k.id) ? icons.star : icons.favorite" size="18px" />{{ store.isFavourite(k.id) ? t('cat.unfav') : t('cat.fav') }}</button><button class="btn btn-s" @click="cmp"><q-icon :name="icons.compare" size="18px" />{{ store.compare.includes(k.id) ? t('cat.uncmp') : t('cat.cmp') }}</button></template></PageHead>
      <div class="split">
        <div><h2>{{ t('cat.sig') }}</h2><p class="big">{{ l(k.sig) }}</p><div class="fx"><h4>{{ t('cat.fact') }}</h4><p>{{ l(k.fact) }}</p></div>
          <div class="sil"><svg :viewBox="`-4 -6 490 112`" role="img" :aria-label="l(vocab.profile[k.profile])"><path v-if="handles[hk]" :d="handles[hk]" class="h" /><g transform="translate(190 0)"><path :d="profiles[k.profile]?.d" /></g><path d="M194 104H456M194 99v10M456 99v10" class="dim" /><text x="325" y="100" text-anchor="middle">{{ k.blade[0] }}–{{ k.blade[1] }} {{ t('common.mm') }}</text></svg></div>
          <div class="rowx"><button class="btn solid" @click="own">{{ t('cat.own') }}</button><router-link v-if="store.compare.length" class="btn" to="/compare?tab=compare">{{ t('cat.goCompare') }}</router-link></div></div>
        <div><dl class="dl"><template v-for="r in rows" :key="r[0]"><dt>{{ t('cat.' + r[0]) }}</dt><dd>{{ r[1] }}</dd></template></dl><p class="caption">{{ t('cat.noteRange') }}</p>
          <div v-if="grindInfo[k.grind]" class="sec"><GrindSvg :grind="k.grind" :thickness="k.spine[1]" :xk="2.4" :label="l(vocab.grind[k.grind])" /><div><h4>{{ t('cat.section') }}: {{ l(vocab.grind[k.grind]).toLowerCase() }}</h4><p class="mute">{{ l(grindInfo[k.grind].text) }}</p></div></div></div>
      </div>
      <section class="section"><div class="sec-head"><h2>{{ t('cat.similar') }}</h2></div><div class="grid of4"><KnifeTile v-for="x in similar" :key="x.id" :knife="x" /></div></section>
    </div>
  </q-page>
  <q-page v-else class="wrap page-pad"><EmptyState page :text="t('cat.notFound')"><router-link class="btn" to="/catalogue">{{ t('cat.title') }}</router-link></EmptyState></q-page>
</template>
<script setup>
import { computed } from 'vue'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
import { icons } from '@/icons'
import { image } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { useKnivesStore } from '@/stores/knives'
import { useUserStore } from '@/stores/user'
import { vocab } from '@/data/knives'
import { grindInfo } from '@/data/geometry'
import { handles, profiles } from '@/utils/geometry'
import PageHead from '@/components/common/PageHead.vue'
import GrindSvg from '@/components/common/GrindSvg.vue'
import KnifeTile from '@/components/common/KnifeTile.vue'
import EmptyState from '@/components/common/EmptyState.vue'
const p = defineProps({ id: String }); const { t, l } = useContent(); const $q = useQuasar(); const router = useRouter(); const store = useKnivesStore(); const k = store.byId(p.id)
if (k) useUserStore().markSeen('knives', k.id)
const hk = ({ wrap: 'stick', folding: 'barrel' })[k?.handle] || k?.handle
const rng = (r) => r[0] === r[1] ? r[0] : `${r[0]}–${r[1]}`
const rows = computed(() => [['status', l(vocab.status[k.status])], ['category', l(store.categories.find(c => c.id === k.cat).name)], ['origin', l(k.origin)], ['period', l(k.period)], ['blade', rng(k.blade) + ' ' + t('common.mm')], ['spine', rng(k.spine) + ' ' + t('common.mm')], ['profile', l(vocab.profile[k.profile])], ['grind', l(vocab.grind[k.grind])], ['steel', l(k.steelText)], ['handle', l(k.handleText)], ['construction', l(vocab.construction[k.construction])], ['use', l(vocab.use[k.use])]])
const similar = k ? store.all.filter(x => x.id !== k.id).map(x => [x, ['cat', 'region', 'profile', 'grind', 'use', 'handle'].filter(f => x[f] === k[f]).length]).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]) : []
const cmp = () => { if (!store.toggleCompare(k.id)) $q.notify(t('cat.cmpFull')) }
const own = () => router.push({ path: '/collection', query: { from: k.id } })
</script>
<style scoped>.ban { position: relative; height: min(58vh, 560px); } .ban img { width: 100%; height: 100%; object-fit: cover; } .ban .caption { position: absolute; right: 18px; bottom: 12px; color: #e9dcc3; text-shadow: 0 1px 4px #000; } .big { font: 400 1.26rem/1.5 var(--serif); margin-top: 12px; } .fx { border-block: 1px solid var(--line); padding: 16px 0; margin: 24px 0; } .fx h4 { color: var(--brass); margin-bottom: 4px; } .sil { margin: 26px 0; } .sil path { fill: color-mix(in srgb, var(--steel) 26%, transparent); stroke: var(--ink); stroke-width: 1.3; } .sil .h { fill: color-mix(in srgb, var(--copper) 30%, transparent); } .sil .dim { stroke: var(--brass); stroke-width: 1; fill: none; } .sil text { fill: var(--brass); font: 400 12px var(--sans); paint-order: stroke; stroke: var(--bg); stroke-width: 6px; } .sec { display: grid; grid-template-columns: 110px 1fr; gap: 20px; margin-top: 26px; align-items: center; } @media (max-width: 600px) { .ban { height: 42vh; } }</style>
