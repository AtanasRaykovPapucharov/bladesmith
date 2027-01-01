<template>
  <q-page class="wrap page-pad"><PageHead :title="t('src.title')" :lede="t('src.lede')" />
    <section><div class="sec-head"><h2>{{ t('src.labels') }}</h2></div><div class="grid g3"><div v-for="k in ['fact', 'typical', 'maker', 'craft', 'interpretation', 'legend', 'fiction']" :key="k"><KindTag :kind="k" /><p class="q-mt-sm">{{ t('src.kindText.' + k) }}</p></div></div></section>
    <section class="section split"><div><h2>{{ t('src.images') }}</h2><p class="q-mt-md">{{ t('src.imagesText') }}</p></div><div><h2>{{ t('src.safety') }}</h2><p class="q-mt-md">{{ t('src.safetyText') }}</p></div></section>
    <section class="section"><div class="sec-head"><h2>{{ t('src.refs') }}</h2></div><ul class="list-rule"><li v-for="(r, id) in references" :key="id"><a v-if="r.url" :href="r.url" target="_blank" rel="noopener">{{ r.name }}</a><span v-else>{{ r.name }}</span><br><span class="mute small">{{ l(r.about) }}</span></li></ul></section></q-page>
</template>
<script setup>
import { useContent } from '@/composables/useContent'
import { references } from '@/data/culture/references'
import PageHead from '@/components/common/PageHead.vue'
import KindTag from '@/components/common/KindTag.vue'
const { t, l } = useContent()
</script>
