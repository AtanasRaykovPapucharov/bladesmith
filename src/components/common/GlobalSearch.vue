<template>
  <q-dialog v-model="open" position="top" @show="input?.focus()" @hide="q = ''">
    <q-card class="gs">
      <div class="in"><q-icon :name="icons.search" size="22px" /><input ref="input" v-model="q" :placeholder="t('common.searchHint')" :aria-label="t('common.searchAll')" @keydown.down.prevent="move(1)" @keydown.up.prevent="move(-1)" @keydown.enter="go(hits[at])"><button class="iconbtn" :aria-label="t('common.close')" @click="open = false"><q-icon :name="icons.close" /></button></div>
      <ul v-if="hits.length" role="listbox"><li v-for="(h, i) in hits" :key="h.to + h.title"><router-link :to="h.to" role="option" :aria-selected="i === at" :class="{ on: i === at }" @click="open = false" @mouseenter="at = i"><span>{{ h.title }}</span><em>{{ h.type }}</em></router-link></li></ul>
      <p v-else-if="q.trim().length > 1" class="no">{{ t('common.noResults', { q }) }}</p>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { icons } from '@/icons'
import { useContent } from '@/composables/useContent'
import { knives } from '@/data/knives'
import { steels } from '@/data/steels'
import { materials } from '@/data/materials'
import { glossary } from '@/data/culture/glossary'
import { makers, traditions } from '@/data/culture'
import { articles } from '@/data/encyclopedia'
import { lessons } from '@/data/academy'
const open = defineModel({ type: Boolean }); const { t, l } = useContent(); const router = useRouter()
const q = ref(''); const at = ref(0); const input = ref(null)
const index = computed(() => [
  ...knives.map(k => ({ n: k.name, to: '/catalogue/' + k.id, type: t('nav.catalogue') })),
  ...articles.map(a => ({ n: a.title, to: '/encyclopedia/' + a.id, type: t('nav.encyclopedia') })),
  ...steels.map(s => ({ n: s.name, to: { path: '/steel-lab', query: { s: s.id } }, type: t('nav.steelLab') })),
  ...glossary.map(g => ({ n: g.term, to: { path: '/dictionary', query: { q: l(g.term) } }, type: t('nav.dictionary') })),
  ...lessons.map(x => ({ n: x.title, to: '/academy/' + x.id, type: t('nav.academy') })),
  ...makers.map(m => ({ n: m.name, to: { path: '/makers', query: { m: m.id } }, type: t('nav.makers') })),
  ...materials.map(m => ({ n: m.name, to: { path: '/materials', query: { m: m.id } }, type: t('nav.materials') })),
  ...traditions.map(w => ({ n: w.name, to: { path: '/world', query: { p: w.id } }, type: t('nav.world') }))
].map(x => ({ ...x, title: l(x.n), key: (typeof x.n === 'string' ? x.n : x.n.bg + ' ' + x.n.en).toLowerCase() })))
const hits = computed(() => {
  const s = q.value.trim().toLowerCase(); if (s.length < 2) return []
  return index.value.filter(x => x.key.includes(s)).sort((a, b) => (b.title.toLowerCase().startsWith(s)) - (a.title.toLowerCase().startsWith(s))).slice(0, 12)
})
watch(hits, () => { at.value = 0 })
const move = (d) => { if (hits.value.length) at.value = (at.value + d + hits.value.length) % hits.value.length }
const go = (h) => { if (h) { open.value = false; router.push(h.to) } }
</script>
<style scoped>
.gs { width: 680px; max-width: 94vw; margin-top: 74px; } .in { display: flex; align-items: center; gap: 12px; padding: 8px 8px 8px 20px; border-bottom: 1px solid var(--line); } input { flex: 1; min-width: 0; background: none; border: 0; outline: 0; color: var(--ink); font: 400 1.15rem var(--sans); padding: 10px 0; }
ul { list-style: none; margin: 0; padding: 8px 0; } a { display: flex; justify-content: space-between; gap: 20px; padding: 10px 20px; color: var(--ink); text-decoration: none; } a.on { background: var(--raised); } em { font-style: normal; color: var(--mute); font-size: .88rem; white-space: nowrap; } .no { padding: 22px 20px; margin: 0; color: var(--mute); }
</style>
