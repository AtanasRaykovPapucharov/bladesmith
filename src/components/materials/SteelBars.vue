<template>
  <div class="sb"><div v-for="p in props_" :key="p.key" class="g"><h4>{{ t('lab.' + p.key) }}</h4><div v-for="(s, i) in steels" :key="s.id" class="r" :title="`${s.name}: ${txt(s, p)}`"><span class="nm">{{ s.name }}</span><span class="tk"><i v-if="val(s, p) !== null" :style="{ width: Math.max(.8, val(s, p) / p.max * 100) + '%', background: `var(--s${i + 1})` }" /></span><span class="num v" :class="{ mute: val(s, p) === null }">{{ txt(s, p) }}</span></div></div>
    <div class="g"><h4>{{ t('lab.hrc') }}</h4><div v-for="(s, i) in steels" :key="s.id" class="r" :title="`${s.name}: ${s.hrc.join('–')} HRC`"><span class="nm">{{ s.name }}</span><span class="tk"><i :style="{ marginLeft: (s.hrc[0] - 50) / 16 * 100 + '%', width: (s.hrc[1] - s.hrc[0]) / 16 * 100 + '%', background: `var(--s${i + 1})`, borderRadius: '4px' }" /></span><span class="num v">{{ s.hrc.join('–') }}</span></div></div></div>
</template>
<script setup>
import { useContent } from '@/composables/useContent'
defineProps({ steels: { type: Array, required: true } }); const { t, num } = useContent()
const props_ = [{ key: 'edge', max: 10 }, { key: 'tough', max: 10 }, { key: 'rust', max: 10 }, { key: 'sharpen', max: 5 }]
const val = (s, p) => p.key === 'sharpen' ? s.sharpen : s.rating[p.key]; const txt = (s, p) => val(s, p) === null ? t('lab.noRating') : num(val(s, p)) + ' / ' + p.max
</script>
<style scoped>.sb { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 30px 56px; } h4 { margin-bottom: 8px; } .r { display: grid; grid-template-columns: 112px 1fr 76px; gap: 12px; align-items: center; padding: 4px 0; font-size: .93rem; } .tk { height: 12px; background: var(--line-soft); } .tk i { display: block; height: 12px; border-radius: 0 4px 4px 0; transition: width .5s var(--ease); } .v { text-align: right; line-height: 1.15; } .v.mute { font-size: .78rem; }</style>
