<template>
  <q-page class="wrap page-pad">
    <PageHead :title="t('geo.title')" :lede="t('geo.lede')" />
    <TabBar v-model="tab" :tabs="['anatomy', 'grinds', 'profiles', 'tangs', 'design'].map(id => ({ id, label: t('geo.' + id) }))" />
    <AnatomyExplorer v-if="tab === 'anatomy'" /><GrindStudio v-else-if="tab === 'grinds'" /><DesignGallery v-else-if="tab === 'design'" />
    <div v-else-if="tab === 'profiles'"><div class="pf"><button v-for="(p, id) in profiles" :key="id" class="plain" :aria-pressed="prof === id" @click="prof = id"><svg viewBox="-4 -4 300 100"><path :d="p.d" /></svg><span>{{ l(vocab.profile[id]) }}</span></button></div>
      <div class="split q-mt-xl"><svg viewBox="-8 -8 310 112" class="bg"><path :d="profiles[prof].d" /></svg><div><h2>{{ l(vocab.profile[prof]) }}</h2><p class="q-mt-sm">{{ l(profileInfo[prof]) }}</p><p class="mute">{{ t('geo.tip') }}: {{ l(tipNames[profiles[prof].tip]).toLowerCase() }}</p><h4 class="q-mb-sm">{{ t('geo.examples') }}</h4><div class="chips"><router-link v-for="k in ex" :key="k.id" class="chip" style="text-decoration: none" :to="'/catalogue/' + k.id">{{ l(k.name) }}</router-link></div></div></div></div>
    <div v-else><div class="grid g2"><article v-for="x in tangs" :key="x.id"><svg viewBox="-4 -4 500 104" class="bg"><path :d="handles.scales" class="o" /><g transform="translate(190 0)"><path :d="profiles.drop.d" /></g><path :d="x.d" /><circle v-for="(c, i) in x.pins" :key="i" :cx="c[0]" :cy="c[1]" r="5" /></svg><h3>{{ l(x.name) }}</h3><p class="mute">{{ l(x.text) }}</p></article></div>
      <div class="sec-head section"><h2>{{ t('geo.spineT') }}</h2></div><div class="grid g3"><article v-for="s in spineDesigns" :key="s.id"><svg viewBox="-4 4 270 62" class="bg sp"><path :d="s.d + ' L260 58 L0 58 Z'" class="nf" /><path :d="s.d" class="ln" /></svg><h3>{{ l(s.name) }}</h3><p class="mute">{{ l(s.text) }}</p></article></div></div>
  </q-page>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useContent } from '@/composables/useContent'
import { knives, vocab } from '@/data/knives'
import { profileInfo, spineDesigns, tangs, tipNames } from '@/data/geometry'
import { handles, profiles } from '@/utils/geometry'
import PageHead from '@/components/common/PageHead.vue'
import TabBar from '@/components/common/TabBar.vue'
import AnatomyExplorer from '@/components/geometry/AnatomyExplorer.vue'
import GrindStudio from '@/components/geometry/GrindStudio.vue'
import DesignGallery from '@/components/geometry/DesignGallery.vue'
const { l, t } = useContent(); const tab = ref(useRoute().query.tab || 'anatomy'); const prof = ref('drop'); const ex = computed(() => knives.filter(k => k.profile === prof.value))
</script>
<style scoped>path, circle { fill: color-mix(in srgb, var(--steel) 26%, transparent); stroke: var(--ink); stroke-width: 1.3; } .o { fill: none; stroke: var(--brass-deep); stroke-dasharray: 6 4; } circle { fill: var(--brass); stroke: none; } .nf { stroke: none; } .ln { fill: none; stroke-width: 2; } .pf { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; } .pf button { padding: 14px; border: 1px solid var(--line-soft); font-size: .93rem; } .pf button:hover { border-color: var(--brass-deep); } .pf button[aria-pressed='true'] { border-color: var(--brass); background: var(--surface); } .bg { width: 100%; } h3 { margin: 8px 0 4px; }</style>
