<template>
  <div class="hs"><div class="rowx between"><label for="hrc">{{ t('lab.hrcHint') }}</label><b class="num">{{ v }} HRC</b></div>
    <div class="tr"><input id="hrc" v-model.number="v" type="range" min="20" max="68" step="1"><span v-for="p in hrcScale" :key="p.at" :style="{ left: (p.at - 20) / 48 * 100 + '%' }" :class="{ on: near.at === p.at }">{{ p.at }}</span></div>
    <p class="nr">{{ l(near.text) }}</p><p class="mute">{{ t('lab.hrcWithin') }}: {{ fits.length ? fits.map(s => s.name).join(', ') : '—' }}</p><p class="mute">{{ t('lab.hrcLesson') }}</p></div>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useContent } from '@/composables/useContent'
import { hrcScale, steels } from '@/data/steels'
const { t, l } = useContent(); const v = ref(60)
const near = computed(() => hrcScale.reduce((a, b) => Math.abs(b.at - v.value) < Math.abs(a.at - v.value) ? b : a))
const fits = computed(() => steels.filter(s => v.value >= s.hrc[0] && v.value <= s.hrc[1]))
</script>
<style scoped>.hs { padding: 20px 0; } label { color: var(--mute); } b { font: 480 2.1rem/1 var(--serif); } .tr { position: relative; padding-bottom: 30px; margin: 10px 0 14px; } input { width: 100%; height: 34px; accent-color: var(--brass); margin: 0; } .tr span { position: absolute; bottom: 4px; transform: translateX(-50%); font-size: .84rem; color: var(--mute); } .tr span::before { content: ''; display: block; width: 1px; height: 6px; background: var(--line); margin: 0 auto 2px; } .tr .on { color: var(--brass); } .nr { font: 420 1.3rem var(--serif); min-height: 2.6em; margin-bottom: 4px; }</style>
