<template>
  <q-page class="wrap page-pad">
    <PageHead :title="t('book.title')" :lede="t('book.lede')"><template #actions><router-link class="btn solid" :to="'/read/' + book.currentChapter.id">{{ book.started ? t('home.continue') : t('home.start') }}</router-link></template></PageHead>
    <div class="rowx between q-mb-sm"><span>{{ t('book.progress') }}</span><b class="num">{{ book.percent }} %</b></div><ProgressLine :value="book.percent" :label="t('book.progress')" class="q-mb-lg" />
    <DrawerCabinet />
    <div class="split section"><section><div class="sec-head"><h2>{{ t('book.virtues') }}</h2></div><VirtueRow /></section>
      <section><div class="sec-head"><h2>{{ t('book.endings') }}</h2></div><ul class="list-rule"><li v-for="(e, id) in endings" :key="id" class="en"><q-icon :name="seen(id) ? icons.medal : icons.lock" size="22px" :class="seen(id) ? 'brass' : 'mute'" /><span :class="seen(id) ? 'serif' : 'mute'">{{ seen(id) ? l(e.title) : t('book.endingLocked') }}</span></li></ul></section></div>
    <section class="section"><div class="sec-head"><h2>{{ t('book.found') }}</h2><span class="mute num">{{ t('common.of', { a: book.found.length, b: discoveries.length }) }}</span></div>
      <div v-if="book.found.length" class="grid g4"><article v-for="d in book.foundItems" :key="d.id" class="tile"><div class="shot"><img v-bind="pic(d.img)" alt=""></div><h3>{{ l(d.name) }}</h3><p class="brass">{{ t('book.kinds.' + d.kind) }}</p><p>{{ l(d.text) }}</p></article></div>
      <EmptyState v-else :text="t('book.foundNone')" /></section>
    <section v-if="rewards.length" class="section"><div class="sec-head"><h2>{{ t('book.rewards') }}</h2></div><div class="grid g4"><KnifeTile v-for="k in rewards" :key="k.id" :knife="k" /></div></section>
    <p class="section measure mute">{{ t('book.fictionNote') }}</p>
    <button v-if="book.started" class="btn danger q-mt-md" @click="restart"><q-icon :name="icons.replay" />{{ t('book.restart') }}</button>
  </q-page>
</template>
<script setup>
import { computed } from 'vue'
import { useQuasar } from 'quasar'
import { icons } from '@/icons'
import { confirm } from '@/utils/confirm'
import { pic } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { useBookStore } from '@/stores/book'
import { chapterById } from '@/data/chapters/meta'
import { discoveries } from '@/data/chapters/discoveries'
import { endings } from '@/data/chapters/endings'
import { knifeById } from '@/data/knives'
import PageHead from '@/components/common/PageHead.vue'
import ProgressLine from '@/components/common/ProgressLine.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import KnifeTile from '@/components/common/KnifeTile.vue'
import DrawerCabinet from '@/components/story/DrawerCabinet.vue'
import VirtueRow from '@/components/story/VirtueRow.vue'
const { t, l } = useContent(); const $q = useQuasar(); const book = useBookStore()
const seen = (id) => book.endingsSeen.includes(id)
const rewards = computed(() => book.done.map(id => knifeById[chapterById[id].reward]))
const restart = () => confirm({ title: t('book.restart'), message: t('book.restartAsk'), ok: t('book.restart'), danger: true }, () => { book.restartStory(); $q.notify(t('book.restarted')) })
</script>
<style scoped>.en { display: flex; gap: 14px; align-items: center; font-size: 1.08rem; }</style>
