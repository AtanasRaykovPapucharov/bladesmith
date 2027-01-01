<template>
  <div class="smap"><svg viewBox="0 0 640 400" role="group" :aria-label="t('lab.map')">
    <g class="gd"><template v-for="n in [0, 2, 4, 6, 8, 10]" :key="n"><path :d="`M${X(0)} ${Y(n)}H${X(7)}`" /><text :x="X(0) - 10" :y="Y(n) + 4" text-anchor="end">{{ n }}</text></template><text v-for="n in 7" :key="'x' + n" :x="X(n)" :y="Y(0) + 20" text-anchor="middle">{{ n }}</text></g>
    <text :x="X(7)" :y="Y(0) + 42" text-anchor="end" class="ax">{{ t('lab.edge') }}</text><text :x="X(0)" y="16" class="ax">{{ t('lab.tough') }}</text>
    <g v-for="g in groups" :key="g.key" class="pt" tabindex="0" role="button" :aria-label="g.list.map(s => s.name).join(', ')" @mouseenter="hot = g" @focus="hot = g" @mouseleave="hot = null" @blur="hot = null" @click="emit('pick', g.list[0].id)" @keydown.enter="emit('pick', g.list[0].id)"><circle :cx="g.x" :cy="g.y" r="18" fill="transparent" /><circle :cx="g.x" :cy="g.y" :r="col(g) ? 9 : 6.5" :fill="col(g) || 'var(--mute)'" stroke="var(--bg)" stroke-width="2" /><text :x="g.x + place(g).dx" :y="g.y + place(g).dy" :text-anchor="place(g).a">{{ g.list.map(s => s.name.replace('CPM ', '')).join(', ') }}</text></g></svg>
    <p class="tip" role="status">{{ hot ? hot.list.map(s => `${s.name}: ${t('lab.tough').toLowerCase()} ${num(s.rating.tough)}, ${t('lab.edge').toLowerCase()} ${num(s.rating.edge)}, ${t('lab.rust').toLowerCase()} ${num(s.rating.rust)}`).join('; ') : t('lab.mapHint') }}</p></div>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useContent } from '@/composables/useContent'
const p = defineProps({ steels: Array, selected: Array }); const emit = defineEmits(['pick']); const { t, num } = useContent(); const hot = ref(null)
const X = (v) => 44 + v / 7 * 560; const Y = (v) => 350 - v / 10 * 318
// Hand-placed labels where neighbouring dots would collide.
const PLACE = { 1095: [-13, 4.5, 'end'], vg10: [0, -14, 'middle'], '440c': [-13, 4.5, 'end'], elmax: [-4, -14, 'middle'], '80crv2': [-13, 4.5, 'end'] }
const place = (g) => { const [dx, dy, a] = PLACE[g.list[0].id] || [13, 4.5, 'start']; return { dx, dy, a } }
const groups = computed(() => { const m = {}; p.steels.filter(s => s.rating.edge !== null).forEach(s => { const k = s.rating.edge + '/' + s.rating.tough; (m[k] ||= { key: k, x: X(s.rating.edge), y: Y(s.rating.tough), list: [] }).list.push(s) }); return Object.values(m) })
const col = (g) => { const i = p.selected.findIndex(id => g.list.some(s => s.id === id)); return i < 0 ? '' : `var(--s${i + 1})` }
</script>
<style scoped>svg { width: 100%; max-width: 820px; display: block; } .gd path { stroke: var(--line-soft); } text { fill: var(--mute); font: 400 12.5px var(--sans); } .ax { fill: var(--ink); } .pt { cursor: pointer; outline: none; } .pt text { fill: var(--ink); } .pt:hover circle:nth-child(2), .pt:focus circle:nth-child(2) { stroke: var(--ink); } .tip { min-height: 3em; color: var(--mute); } @media (max-width: 560px) { text { font-size: 16px; } }</style>
