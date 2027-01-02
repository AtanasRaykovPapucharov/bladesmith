<template>
  <q-page v-if="x && store.isOpen(x.level)" class="wrap page-pad">
    <PageHead :title="l(x.title)" back="/academy" :back-label="`${t('acad.title')}, ${t('acad.level', { n: x.level }).toLowerCase()}`" :lede="l(x.goal)" />
    <div class="split"><div>
      <section v-for="(point, i) in x.points" :key="i" class="pt"><h3>{{ l(point[0]) }}</h3><p>{{ l(point[1]) }}</p></section>
      <HeatCurve v-if="x.diagram === 'heat'" /><div v-else-if="x.diagram === 'grinds' || x.diagram === 'edge'" class="gr"><figure v-for="g in grinds" :key="g"><GrindSvg :grind="g" :label="l(grindInfo[g].name)" /><figcaption class="caption">{{ l(grindInfo[g].name) }}</figcaption></figure></div><router-link v-else-if="x.diagram" class="btn" :to="'/geometry?tab=' + x.diagram">{{ t('geo.' + x.diagram) }}</router-link>
      <div class="ex"><h4>{{ t('acad.exercise') }}</h4><p>{{ l(x.exercise) }}</p></div></div>
      <aside><Pic :src="x.img" :alt="l(x.title)" /><h4 class="q-mt-lg q-mb-sm">{{ t('acad.terms') }}</h4><dl class="tm"><template v-for="g in terms" :key="g.id"><dt>{{ l(g.term) }}</dt><dd>{{ l(g.def) }}</dd></template></dl><h4 class="q-mt-lg q-mb-sm">{{ t('acad.more') }}</h4><router-link v-for="a in arts" :key="a.id" class="al" :to="'/encyclopedia/' + a.id">{{ l(a.title) }}</router-link></aside></div>
    <section class="section qz"><div class="sec-head"><h2>{{ t('acad.quiz') }}</h2></div><div :key="round"><QuestionBlock v-for="(q, i) in qs" :key="q.id" :q="q" class="qq" @answer="ok => { res[i] = ok; quiz.answer(ok) }" /></div>
      <div v-if="!saved" class="rowx"><button class="btn solid" :disabled="answered < qs.length" @click="finish">{{ t('acad.finish') }}</button><span v-if="answered < qs.length" class="mute">{{ t('acad.answerAll') }}</span></div>
      <div v-else class="sv"><h3>{{ t('acad.saved') }}</h3><p>{{ t('acad.score', { a: right, b: qs.length }) }}</p><div class="rowx"><router-link v-if="next" class="btn solid" :to="'/academy/' + next.id">{{ t('acad.nextLesson') }}: {{ l(next.title) }}</router-link><router-link v-else class="btn solid" to="/academy">{{ t('acad.title') }}</router-link><button class="btn" @click="again">{{ t('acad.retry') }}</button></div></div></section>
  </q-page>
  <q-page v-else class="wrap page-pad"><EmptyState page :text="x ? t('acad.lockedLevel') : t('acad.notFound')"><router-link class="btn" to="/academy">{{ t('acad.title') }}</router-link></EmptyState></q-page>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useContent } from '@/composables/useContent'
import { useAcademyStore } from '@/stores/academy'
import { useQuizStore } from '@/stores/quiz'
import { glossary } from '@/data/culture/glossary'
import { articleById } from '@/data/encyclopedia'
import { bankById, reorder } from '@/data/quizzes'
import { grindInfo } from '@/data/geometry'
import { grinds } from '@/utils/geometry'
import PageHead from '@/components/common/PageHead.vue'
import Pic from '@/components/common/Pic.vue'
import GrindSvg from '@/components/common/GrindSvg.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import HeatCurve from '@/components/materials/HeatCurve.vue'
import QuestionBlock from '@/components/story/QuestionBlock.vue'
const p = defineProps({ id: String }); const { t, l } = useContent(); const store = useAcademyStore(); const quiz = useQuizStore(); const x = store.byId(p.id)
const terms = (x?.terms || []).map(i => glossary.find(g => g.id === i)); const arts = (x?.articles || []).map(i => articleById[i])
const make = () => (x?.quiz || []).map(i => bankById[i]).map(q => q.cat === 'tf' ? q : reorder(q)); const qs = ref(make()); const res = ref({}); const round = ref(0); const saved = ref(false)
const answered = computed(() => Object.keys(res.value).length); const right = computed(() => Object.values(res.value).filter(Boolean).length)
const next = computed(() => { const n = store.lessons[store.lessons.indexOf(x) + 1]; return n && store.isOpen(n.level) ? n : null })
const finish = () => { store.finish(x.id, right.value / qs.value.length); saved.value = true }; const again = () => { qs.value = make(); res.value = {}; saved.value = false; round.value++ }
</script>
<style scoped>.pt { margin-bottom: 26px; } .pt p { margin-top: 6px; font-size: 1.07rem; line-height: 1.65; max-width: 60ch; } .ex { margin-top: 30px; padding: 18px 0; border-block: 1px solid var(--line); } .ex h4 { color: var(--brass); margin-bottom: 4px; } .ex p { font: 420 1.2rem/1.45 var(--serif); } .tm { margin: 0; } dt { font-weight: 550; } dd { margin: 0 0 9px; color: var(--mute); font-size: .94rem; } .al { display: block; padding: 4px 0; } .qz { max-width: 760px; } .qq { padding-bottom: 34px; } figure { margin: 0; } .gr { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 14px; margin: 24px 0; } .sv { border: 1px solid var(--good); padding: 22px; }</style>
