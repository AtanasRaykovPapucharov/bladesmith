<template>
  <q-page class="mu"><transition name="page" mode="out-in"><img :key="e.id" :src="image(e.img)" :alt="l(e.name)" class="bg"></transition>
    <header><span>{{ t('cab.exhibit', { a: i + 1, b: exhibits.length }) }}</span><router-link to="/cabinet" class="iconbtn" :aria-label="t('cab.exit')"><q-icon :name="icons.close" /></router-link></header>
    <div class="lb"><p class="w">{{ l(wings[e.wing]) }}</p><h1>{{ l(e.name) }}</h1><p class="d">{{ l(e.date) }}</p><p>{{ l(e.text) }}</p><p class="wh">{{ t('cab.where') }}: {{ l(e.where) }}</p><p class="wh">{{ t(e.img.includes('pattern') ? 'common.schematic' : 'common.render') }}</p></div>
    <nav><button class="btn" @click="go(-1)"><q-icon :name="icons.back" />{{ t('common.prev') }}</button><span class="gt-sm">{{ t('cab.keys') }}</span><button class="btn" @click="go(1)">{{ t('common.next') }}<q-icon :name="icons.forward" /></button></nav></q-page>
</template>
<script setup>
import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { icons } from '@/icons'
import { image } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { useUserStore } from '@/stores/user'
import { exhibits, wings } from '@/data/culture'
const p = defineProps({ index: { type: String, default: '0' } }); const { t, l } = useContent(); const router = useRouter(); const user = useUserStore()
const i = computed(() => { const n = parseInt(p.index) || 0; return Math.min(Math.max(0, n), exhibits.length - 1) }); const e = computed(() => exhibits[i.value])
watch(e, v => user.markSeen('exhibits', v.id), { immediate: true })
const go = (d) => router.replace('/museum/' + (i.value + d + exhibits.length) % exhibits.length)
const key = (ev) => { if (ev.key === 'ArrowRight') go(1); if (ev.key === 'ArrowLeft') go(-1); if (ev.key === 'Escape') router.push('/cabinet') }
onMounted(() => window.addEventListener('keydown', key)); onBeforeUnmount(() => window.removeEventListener('keydown', key))
</script>
<style scoped>.mu { position: relative; min-height: 100vh; background: #0b0807; color: #f1e6d2; display: flex; flex-direction: column; overflow: hidden; } .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } .mu::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(9,6,5,.93) 0%, rgba(9,6,5,.66) 34%, transparent 62%), linear-gradient(0deg, rgba(9,6,5,.75), transparent 24%); } header, .lb, nav { position: relative; z-index: 1; padding-inline: clamp(20px, 5vw, 70px); } header { display: flex; justify-content: space-between; align-items: center; height: 74px; color: #bfae91; } header .iconbtn { color: #f1e6d2; } .lb { flex: 1; display: flex; flex-direction: column; justify-content: center; max-width: 600px; } .w { color: #d3a55a; margin-bottom: 8px; } h1 { font-size: clamp(2.1rem, 4.6vw, 3.7rem); } .d { font: 420 1.2rem var(--serif); color: #d8c8a9; margin: 12px 0 20px; } .wh { color: #bfae91; font-size: .92rem; margin-bottom: 4px; } nav { display: flex; justify-content: space-between; align-items: center; padding-block: 22px; color: #bfae91; font-size: .9rem; } nav .btn { color: #f1e6d2; border-color: #8d6930; } nav .btn:hover { background: rgba(211,165,90,.2); } @media (max-width: 760px) { .mu::after { background: linear-gradient(0deg, rgba(9,6,5,.96) 40%, rgba(9,6,5,.1) 78%); } .bg { height: 62%; } .lb { justify-content: flex-end; } }</style>
