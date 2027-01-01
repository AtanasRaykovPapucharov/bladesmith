<template>
  <div class="scroll-x"><table class="tbl cp"><thead><tr><th>{{ t('lab.grade') }}</th><th v-for="e in els" :key="e" class="num" :title="name(e)">{{ e }}</th></tr></thead><tbody><tr v-for="(s, i) in steels" :key="s.id"><th scope="row"><i :style="{ background: `var(--s${i + 1})` }" />{{ s.name }}</th><td v-for="e in els" :key="e" class="num"><span v-if="s.comp[e]" class="cell">{{ num(s.comp[e]) }}<b :style="{ height: Math.max(2, Math.sqrt(s.comp[e] / 18) * 46) + 'px', background: `var(--s${i + 1})` }" /></span><span v-else class="mute">–</span></td></tr></tbody></table></div>
</template>
<script setup>
import { computed } from 'vue'
import { useContent } from '@/composables/useContent'
import { elements } from '@/data/steels'
const p = defineProps({ steels: Array }); const { t, l, num } = useContent(); const name = (e) => l(elements.find(x => x.id === e)?.name)
const els = computed(() => elements.map(e => e.id).filter(e => p.steels.some(s => s.comp[e])))
</script>
<style scoped>.cp { min-width: 520px; } .cp td { vertical-align: bottom; } .cp th[scope] { color: var(--ink); font-size: .95rem; vertical-align: bottom; white-space: nowrap; } .cp th i { display: inline-block; width: 11px; height: 11px; margin-right: 9px; } .cell { display: inline-flex; flex-direction: column; align-items: center; gap: 5px; } .cell b { width: 16px; display: block; border-radius: 4px 4px 0 0; }</style>
