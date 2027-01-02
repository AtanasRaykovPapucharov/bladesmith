<template>
  <div class="ax"><svg viewBox="0 0 520 134" role="group" :aria-label="t('geo.anatomy')">
    <path d="M210 34 L400 34 C440 36 470 54 492 74 C460 88 420 92 380 92 L240 92 L238 84 L210 84 Z" class="b" /><path d="M240 62 L400 60 C440 60 470 66 492 74 C460 88 420 92 380 92 L240 92 Z" class="bv" /><path d="M198 32h12v54h-12Z" class="bo" /><path d="M198 34 L198 84 C170 90 150 78 120 78 C92 78 70 92 44 92 C26 92 20 74 24 56 C28 40 44 34 74 36 C120 40 160 32 198 34 Z" class="h" /><path d="M198 79 C170 85 150 74 120 74 C92 74 70 87 44 87" class="tg" /><circle v-for="x in [170, 124, 84]" :key="x" :cx="x" cy="60" r="4.5" class="pin" />
    <g v-for="p in anatomy" :key="p.id" class="sp" :class="{ on: sel === p.term }" tabindex="0" role="button" :aria-label="term(p).name" :aria-pressed="sel === p.term" @click="sel = p.term" @keydown.enter="sel = p.term" @keydown.space.prevent="sel = p.term"><path :d="`M${p.x} ${p.y}L${p.lx} ${p.ly > 60 ? p.ly - 7 : p.ly + 4}`" /><circle :cx="p.x" :cy="p.y" r="9" class="hit" /><circle :cx="p.x" :cy="p.y" r="2.8" /><circle :cx="p.lx" :cy="p.ly" r="7.5" class="nb" /><text :x="p.lx" :y="p.ly + 2.8" text-anchor="middle">{{ anatomy.indexOf(p) + 1 }}</text></g></svg>
    <p class="mute">{{ t('geo.anatomyHint') }}</p>
    <div class="split"><div class="ds"><h2>{{ cur.name }}</h2><p class="mute">{{ cur.other }}</p><p class="tx">{{ cur.def }}</p></div><ol><li v-for="p in anatomy" :key="p.id"><button class="plain" :class="{ on: sel === p.term }" @click="sel = p.term">{{ term(p).name }}</button></li></ol></div></div>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useContent } from '@/composables/useContent'
import { anatomy } from '@/data/geometry'
import { glossary } from '@/data/culture/glossary'
const { t, l, locale } = useContent(); const sel = ref('edge')
const byId = (id) => { const g = glossary.find(x => x.id === id); return { name: l(g.term), other: g.term[locale.value === 'bg' ? 'en' : 'bg'], def: l(g.def) } }
const term = (p) => byId(p.term); const cur = computed(() => byId(sel.value))
</script>
<style scoped>svg { width: 100%; display: block; margin-bottom: 12px; } .b { fill: color-mix(in srgb, var(--steel) 30%, transparent); stroke: var(--ink); } .bv { fill: color-mix(in srgb, var(--steel) 34%, transparent); stroke: var(--ink); stroke-width: .7; } .h { fill: color-mix(in srgb, var(--copper) 34%, transparent); stroke: var(--ink); } .bo { fill: var(--brass); stroke: var(--ink); } .tg { fill: none; stroke: var(--steel); stroke-width: 1.4; } .pin { fill: var(--brass); }
.sp { cursor: pointer; outline: none; } .sp path { stroke: var(--mute); stroke-width: .6; } .sp circle { fill: var(--mute); } .sp .nb { fill: var(--bg); stroke: var(--mute); } .sp text { font: 500 8px var(--sans); fill: var(--ink); } .sp:hover .nb, .sp:focus .nb { stroke: var(--brass); } .sp.on path { stroke: var(--brass); stroke-width: 1.1; } .sp.on circle { fill: var(--brass); } .sp.on .nb { fill: var(--brass); stroke: var(--brass); } .sp.on text { fill: var(--on-brass); }
.split { margin-top: 28px; } .tx { font: 400 1.3rem/1.45 var(--serif); max-width: 40ch; } ol { columns: 2; margin: 0; padding-left: 26px; } li { padding: 2px 0; break-inside: avoid; color: var(--mute); } li button { padding: 5px 4px; color: var(--ink); } li button:hover, li .on { color: var(--brass); } @media (max-width: 560px) { .ax { margin-inline: -8px; } }.sp .hit, .sp.on .hit { fill: transparent; }</style>
