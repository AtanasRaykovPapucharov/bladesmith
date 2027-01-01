<template>
  <q-page class="wrap page-pad"><PageHead :title="t('makers.title')" :lede="t('makers.lede')" />
    <div class="mk"><article v-for="m in makers" :id="'m-' + m.id" :key="m.id" :class="{ hl: $route.query.m === m.id }"><div class="hd"><h2>{{ l(m.name) }}</h2><p class="mute">{{ l(m.years) }}, {{ l(m.place) }}</p></div><div><p class="kn">{{ t('makers.known') }}: {{ l(m.known) }}</p><p>{{ l(m.text) }}</p><KindTag :kind="m.kind" /></div><router-link :to="'/catalogue/' + m.knife" class="kk"><img :src="image(knifeById[m.knife].img)" alt="" loading="lazy"><small>{{ t('makers.knife') }}: {{ l(knifeById[m.knife].name) }}</small></router-link></article></div></q-page>
</template>
<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { image } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { makers } from '@/data/culture'
import { knifeById } from '@/data/knives'
import PageHead from '@/components/common/PageHead.vue'
import KindTag from '@/components/common/KindTag.vue'
const { t, l } = useContent(); const m = useRoute().query.m
onMounted(() => { if (m) setTimeout(() => document.getElementById('m-' + m)?.scrollIntoView({ block: 'center' }), 350) })
</script>
<style scoped>article { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr) 200px; gap: clamp(20px, 4vw, 52px); padding: 30px 0; border-top: 1px solid var(--line-soft); } .hl { border-top: 3px solid var(--brass); } .kn { color: var(--brass); margin-bottom: 8px; } .kk { color: var(--mute); text-decoration: none; } .kk img { width: 100%; aspect-ratio: 16/10; object-fit: cover; margin-bottom: 7px; } .kk:hover { color: var(--brass); } @media (max-width: 860px) { article { grid-template-columns: minmax(0, 1fr); gap: 12px; } .kk { max-width: 260px; } }</style>
