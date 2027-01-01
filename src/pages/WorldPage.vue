<template>
  <q-page class="wrap page-pad"><PageHead :title="t('world.title')" :lede="t('world.lede')"><template #actions><div class="chips"><button class="chip" :aria-pressed="!zoom" @click="zoom = false">{{ t('world.whole') }}</button><button class="chip" :aria-pressed="zoom" @click="zoom = true">{{ t('world.zoom') }}</button></div></template></PageHead>
    <svg :viewBox="zoom ? '478 42 146 112' : '150 10 770 330'" class="map" role="group" :aria-label="t('world.title')"><path :d="landPath" class="ld" :stroke-width="zoom ? .3 : .6" /><g v-for="p in pts" :key="p.id" class="p" :class="{ on: cur.id === p.id }" tabindex="0" role="button" :aria-label="l(p.name)" :aria-pressed="cur.id === p.id" @click="cur = p" @keydown.enter="cur = p" @keydown.space.prevent="cur = p"><circle :cx="p.x" :cy="p.y" :r="(zoom ? 4 : 13)" fill="transparent" /><circle :cx="p.x" :cy="p.y" :r="(cur.id === p.id ? 6.5 : 4.4) * k" class="dt" :stroke-width="1.4 * k" /><text v-if="cur.id === p.id" :x="p.x + (p.x > 800 ? -9 : 9) * k" :y="p.y + 4 * k" :text-anchor="p.x > 800 ? 'end' : 'start'" :font-size="(zoom ? 20 : 15) * k">{{ l(p.name) }}</text></g></svg>
    <p class="mute small">{{ t('world.hint') }}</p>
    <div class="split q-mt-lg"><div><h2>{{ l(cur.name) }}</h2><p class="brass">{{ l(cur.country) }}</p><p class="tx">{{ l(cur.text) }}</p><h4 class="q-mb-sm">{{ t('world.knives') }}</h4><div class="grid g4"><KnifeTile v-for="id in cur.knives" :key="id" :knife="knifeById[id]" /></div></div><ul class="list-rule cl"><li v-for="p in traditions" :key="p.id"><button class="plain" :class="{ on: cur.id === p.id }" @click="cur = p">{{ l(p.name) }}<small>{{ l(p.country) }}</small></button></li></ul></div></q-page>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useContent } from '@/composables/useContent'
import { traditions } from '@/data/culture'
import { landPath, project } from '@/data/culture/worldPath'
import { knifeById } from '@/data/knives'
import PageHead from '@/components/common/PageHead.vue'
import KnifeTile from '@/components/common/KnifeTile.vue'
const { t, l } = useContent(); const zoom = ref(false); const k = computed(() => zoom.value ? 0.2 : 1); const cur = ref(traditions.find(x => x.id === useRoute().query.p) || traditions[0])
const pts = traditions.map(p => { const [x, y] = project(p.lon, p.lat); return { ...p, x, y } })
</script>
<style scoped>.map { width: 100%; background: var(--sunk); border: 1px solid var(--line-soft); display: block; margin-bottom: 8px; } .ld { fill: var(--raised); stroke: var(--brass-deep); } .p { cursor: pointer; outline: none; } .dt { fill: var(--bg); stroke: var(--brass); } .p:hover .dt, .p:focus .dt, .on .dt { fill: var(--brass); } text { fill: var(--ink); font-family: var(--serif); paint-order: stroke; stroke: var(--sunk); stroke-width: .25em; } .tx { font: 400 1.25rem/1.5 var(--serif); max-width: 48ch; } .cl { columns: 2; column-gap: 28px; } .cl li { break-inside: avoid; padding: 0; } .cl button { width: 100%; padding: 10px 0; } .cl small { display: block; color: var(--mute); } .cl .on, .cl button:hover { color: var(--brass); }</style>
