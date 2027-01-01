<template>
  <div><div class="cv"><svg viewBox="-8 -12 500 120" role="img" :aria-label="title"><defs><pattern id="hm" width="260" height="160" patternUnits="userSpaceOnUse"><image :href="image('materials/' + handleMaterial[mat])" x="-60" y="-50" width="460" height="306" preserveAspectRatio="xMidYMid slice" /></pattern></defs><path :d="handles[h]" fill="url(#hm)" class="h" /><g transform="translate(189 0)"><path :d="profiles[p].d" class="b" /></g></svg></div>
    <div class="op"><div><h4>{{ t('geo.pickProfile') }}</h4><div class="chips"><button v-for="(_, id) in profiles" :key="id" class="chip" :aria-pressed="p === id" @click="p = id">{{ l(vocab.profile[id]) }}</button></div></div><div><h4>{{ t('geo.pickHandle') }}</h4><div class="chips"><button v-for="(_, id) in handles" :key="id" class="chip" :aria-pressed="h === id" @click="h = id">{{ l(vocab.handle[id]) }}</button></div></div><div><h4>{{ t('geo.pickMat') }}</h4><div class="chips"><button v-for="(_, id) in handleMaterial" :key="id" class="chip" :aria-pressed="mat === id" @click="mat = id">{{ l(materials.find(m => m.id === id).name) }}</button></div></div></div>
    <div class="rowx between q-mt-lg"><p class="q-mb-none">{{ l(profileInfo[p]) }}</p><button class="btn solid" @click="save">{{ t('geo.toJournal') }}</button></div>
    <div class="sec-head section"><h2>{{ t('geo.examples') }}</h2></div><div v-if="ex.length" class="grid of4"><KnifeTile v-for="k in ex" :key="k.id" :knife="k" /></div><p v-else class="mute">{{ t('geo.noExamples') }}</p></div>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { image } from '@/utils/images'
import { todayIso } from '@/utils/day'
import { useContent } from '@/composables/useContent'
import { useJournalStore } from '@/stores/journal'
import { knives, vocab } from '@/data/knives'
import { materials } from '@/data/materials'
import { profileInfo } from '@/data/geometry'
import { handleMaterial, handles, profiles } from '@/utils/geometry'
import KnifeTile from '@/components/common/KnifeTile.vue'
const { t, l } = useContent(); const $q = useQuasar(); const journal = useJournalStore(); const p = ref('recurve'); const h = ref('eared'); const mat = ref('horn')
const title = computed(() => [l(vocab.profile[p.value]), l(vocab.handle[h.value]), l(materials.find(m => m.id === mat.value).name)].join(', '))
const ex = computed(() => knives.filter(k => k.profile === p.value && k.handle === h.value).concat(knives.filter(k => k.profile === p.value && k.handle !== h.value)).slice(0, 4))
function save () { journal.save({ type: 'concept', title: title.value, date: todayIso(), text: l(profileInfo[p.value]), tags: [t('geo.design')], photos: [], stage: 0 }); $q.notify(t('geo.savedIdea')) }
</script>
<style scoped>.cv { background: var(--surface); border: 1px solid var(--line-soft); padding: clamp(14px, 4vw, 44px); } .b { fill: color-mix(in srgb, var(--steel) 55%, var(--raised)); stroke: var(--ink); stroke-width: 1.1; } .h { stroke: var(--ink); stroke-width: 1.1; } .op { display: grid; gap: 20px; margin-top: 26px; } h4 { margin-bottom: 8px; } .rowx p { max-width: 60ch; }</style>
