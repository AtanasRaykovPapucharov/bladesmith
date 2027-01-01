<template>
  <q-page class="cabn"><div class="wrap page-pad"><PageHead :title="t('cab.title')" :lede="t('cab.lede')"><template #actions><router-link class="btn solid" to="/museum/0"><q-icon :name="icons.expand" size="18px" />{{ t('cab.enter') }}</router-link></template></PageHead>
    <section v-for="(name, w) in wings" :key="w" class="section w"><div class="sec-head"><h2>{{ l(name) }}</h2></div><div class="gal"><router-link v-for="e in exhibits.filter(x => x.wing === w)" :key="e.id" :to="'/museum/' + exhibits.indexOf(e)" class="ex"><span class="fr"><img :src="image(e.img)" :alt="l(e.name)" loading="lazy"></span><b>{{ l(e.name) }}</b><small>{{ l(e.date) }}</small><small>{{ l(e.where) }}</small></router-link></div></section></div></q-page>
</template>
<script setup>
import { icons } from '@/icons'
import { image } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { exhibits, wings } from '@/data/culture'
import PageHead from '@/components/common/PageHead.vue'
const { t, l } = useContent()
</script>
<style scoped>.w { margin-top: 48px; } .gal { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 225px), 1fr)); gap: 34px 26px; } .ex { color: inherit; text-decoration: none; } .fr { display: block; padding: 12px; background: var(--surface); border: 1px solid var(--brass-deep); box-shadow: inset 0 0 0 4px var(--bg), 0 18px 40px rgba(0,0,0,.25); transition: border-color .25s; } .fr img { width: 100%; aspect-ratio: 4/3; object-fit: cover; } .ex:hover .fr { border-color: var(--brass); } .ex b { display: block; font: 480 1.2rem/1.25 var(--serif); margin: 14px 0 4px; } .ex:hover b { color: var(--brass); } small { display: block; color: var(--mute); font-size: .9rem; }</style>
