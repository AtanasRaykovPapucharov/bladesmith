<template>
  <q-page class="wrap page-pad">
    <PageHead :title="t('acad.title')" :lede="t('acad.lede')"><template #actions><router-link v-if="store.next" class="btn solid" :to="'/academy/' + store.next.id">{{ t('home.lesson') }}</router-link></template></PageHead>
    <div class="rowx between q-mb-sm"><span>{{ t('acad.progress') }}</span><b class="num">{{ store.percent }} %</b></div><ProgressLine :value="store.percent" :label="t('acad.progress')" />
    <section v-for="lv in store.levels" :key="lv.id" class="lv" :class="{ shut: !store.isOpen(lv.id) }"><header><span class="n">{{ lv.id }}</span><div><h2>{{ l(lv.name) }}</h2><p class="brass">{{ l(lv.rank) }}</p><p class="mute">{{ l(lv.text) }}</p><p v-if="!store.isOpen(lv.id)" class="small"><q-icon :name="icons.lock" /> {{ t('acad.lockedLevel') }}</p><ProgressLine v-else :value="store.levelPercent(lv.id)" :label="l(lv.name)" class="q-mt-sm" /></div></header>
      <ol><li v-for="x in store.lessons.filter(a => a.level === lv.id)" :key="x.id"><component :is="store.isOpen(lv.id) ? 'router-link' : 'span'" :to="store.isOpen(lv.id) ? '/academy/' + x.id : undefined" class="ls"><img v-bind="pic(x.img)" alt=""><span><b>{{ l(x.title) }}</b><em>{{ l(x.goal) }}</em></span><span v-if="store.isDone(x.id)" class="ok"><q-icon :name="icons.check" size="18px" />{{ Math.round(store.done[x.id] * 100) }} %</span></component></li></ol></section>
  </q-page>
</template>
<script setup>
import { icons } from '@/icons'
import { pic } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { useAcademyStore } from '@/stores/academy'
import PageHead from '@/components/common/PageHead.vue'
import ProgressLine from '@/components/common/ProgressLine.vue'
const { t, l } = useContent(); const store = useAcademyStore()
</script>
<style scoped>.lv { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); margin-top: 52px; padding-top: 26px; border-top: 1px solid var(--line); } .lv header { display: grid; grid-template-columns: auto 1fr; gap: 18px; align-self: start; } .n { font: 420 3.6rem/.86 var(--serif); color: var(--brass); } .lv header p { margin: 4px 0 0; } ol { list-style: none; margin: 0; padding: 0; } .ls { display: grid; grid-template-columns: 104px 1fr auto; gap: 18px; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--line-soft); color: inherit; text-decoration: none; } .ls img { width: 104px; height: 68px; object-fit: cover; } .ls b { display: block; font: 480 1.18rem var(--serif); } a.ls:hover b { color: var(--brass); } .ls em { font-style: normal; color: var(--mute); font-size: .93rem; } .ok { color: var(--good); display: inline-flex; gap: 5px; align-items: center; font-size: .92rem; } .shut .ls img, .shut .n { opacity: .5; } .shut .ls b { color: var(--mute); } @media (max-width: 860px) { .lv { grid-template-columns: minmax(0, 1fr); } .ls { grid-template-columns: 78px 1fr auto; gap: 13px; } .ls img { width: 78px; height: 58px; } }</style>
