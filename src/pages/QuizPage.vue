<template>
  <q-page class="wrap page-pad">
    <template v-if="stage === 'pick'">
      <PageHead :title="t('quiz.title')" :lede="t('quiz.lede')" />
      <div class="rowx between bar"><div><p class="mute small q-mb-xs">{{ t('quiz.difficulty') }}</p><div class="chips"><button v-for="n in 3" :key="n" class="chip" :aria-pressed="level === n" @click="level = n">{{ t('quiz.l' + n) }}</button></div></div><dl class="st"><div><dt>{{ t('quiz.played') }}</dt><dd class="num">{{ store.played }}</dd></div><div><dt>{{ t('quiz.accuracy') }}</dt><dd class="num">{{ store.accuracy }} %</dd></div><div><dt>{{ t('quiz.bestStreak') }}</dt><dd class="num">{{ store.bestStreak }}</dd></div></dl></div>
      <div class="qc"><button v-for="c in cats" :key="c.id" class="plain" :class="{ mix: c.id === 'mixed' }" @click="start(c.id)"><img v-bind="pic(c.img)" alt=""><span><b>{{ l(c.name) }}</b><small>{{ store.bestFor(c.id + '-' + level) ? t('quiz.best', { n: store.bestFor(c.id + '-' + level) }) : t('quiz.noBest') }}</small></span></button></div>
      <p class="caption">{{ t('quiz.scoring') }}</p>
    </template>
    <div v-else-if="stage === 'play'" class="pl"><div class="rowx between"><span class="mute">{{ t('quiz.question', { a: at + 1, b: round.length }) }}</span><span class="num">{{ t('quiz.points', { n: points }, points) }}<template v-if="run > 1">, {{ t('quiz.streak', { n: run }).toLowerCase() }}</template></span><button class="btn btn-s" @click="stage = 'pick'">{{ t('quiz.quit') }}</button></div><ProgressLine :value="(at + (done ? 1 : 0)) / round.length * 100" :label="t('quiz.question', { a: at + 1, b: round.length })" class="q-my-lg" />
      <QuestionBlock :key="at" :q="q" :media="!!q.media" @answer="onAnswer"><template #media><img v-if="q.media?.img" :src="image(q.media.img)" alt="" class="qi"><GrindSvg v-else-if="q.media?.grind" :grind="q.media.grind" class="qg" /><table v-else-if="q.media?.comp" class="tbl qt"><caption class="caption">{{ t('quiz.comp') }}</caption><thead><tr><th v-for="(_, e) in q.media.comp" :key="e">{{ e }}</th></tr></thead><tbody><tr><td v-for="(v, e) in q.media.comp" :key="e" class="num" style="text-align: left">{{ num(v) }}</td></tr></tbody></table></template></QuestionBlock>
      <button v-if="done" ref="nextBtn" class="btn solid q-mt-lg" @click="next">{{ at + 1 < round.length ? t('quiz.next') : t('quiz.finish') }}</button></div>
    <div v-else class="pl"><p class="mute">{{ l(cats.find(c => c.id === cat).name) }}, {{ t('quiz.l' + level) }}</p><h1 class="num">{{ t('quiz.points', { n: points }, points) }}</h1><p class="lede">{{ t('acad.score', { a: rights, b: round.length }) }}</p><p v-if="record" class="brass"><q-icon :name="icons.medal" size="22px" /> {{ t('quiz.record') }}</p>
      <div class="rowx q-my-lg"><button v-if="level < 3 && rights / round.length >= .8" class="btn solid" @click="level++; start(cat)">{{ t('quiz.nextLevel', { n: t('quiz.l' + (level + 1)) }) }}</button><button class="btn" @click="start(cat)">{{ t('quiz.again') }}</button><button class="btn" @click="stage = 'pick'">{{ t('quiz.others') }}</button></div>
      <template v-if="missed.length"><div class="sec-head"><h2>{{ t('quiz.review') }}</h2></div><ul class="list-rule"><li v-for="m in missed" :key="m.id"><b>{{ l(m.q) }}</b><br><span class="good">{{ l(m.options[m.a]) }}</span><p class="mute">{{ l(m.why) }}</p></li></ul></template></div>
  </q-page>
</template>
<script setup>
import { computed, nextTick, ref } from 'vue'
import { icons } from '@/icons'
import { image, pic } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { useQuizStore } from '@/stores/quiz'
import { buildRound, quizCategories } from '@/data/quizzes'
import { t as tr } from '@/data/tr'
import PageHead from '@/components/common/PageHead.vue'
import ProgressLine from '@/components/common/ProgressLine.vue'
import GrindSvg from '@/components/common/GrindSvg.vue'
import QuestionBlock from '@/components/story/QuestionBlock.vue'
const { t, l, num } = useContent(); const store = useQuizStore(); const cats = [{ id: 'mixed', name: tr('Смесен тест', 'Mixed quiz'), img: 'images/workshop' }, ...quizCategories]
const stage = ref('pick'); const level = ref(1); const cat = ref('mixed'); const round = ref([]); const at = ref(0); const points = ref(0); const run = ref(0); const rights = ref(0); const done = ref(false); const missed = ref([]); const record = ref(false); const nextBtn = ref(null)
const q = computed(() => round.value[at.value])
function start (c) { cat.value = c; round.value = buildRound(c, level.value, c === 'geometry' || c === 'workshop' || c === 'metallurgy' ? 8 : 10); at.value = points.value = run.value = rights.value = 0; done.value = false; missed.value = []; stage.value = 'play'; window.scrollTo(0, 0) }
async function onAnswer (ok) { done.value = true; store.answer(ok); if (ok) { rights.value++; run.value++; points.value += 10 * q.value.lvl + Math.min(10, (run.value - 1) * 2) } else { run.value = 0; missed.value.push(q.value) } await nextTick(); nextBtn.value?.focus({ preventScroll: true }) }
function next () { if (at.value + 1 < round.value.length) { at.value++; done.value = false; return } record.value = store.finish(cat.value + '-' + level.value, points.value, rights.value, round.value.length); stage.value = 'end'; window.scrollTo(0, 0) }
</script>
<style scoped>.bar { align-items: flex-end; margin-bottom: 26px; } .st { display: flex; gap: 32px; margin: 0; } .st dt { color: var(--mute); font-size: .86rem; } .st dd { margin: 0; font: 480 1.6rem var(--serif); } .qc { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr)); gap: 14px; } .qc button { position: relative; aspect-ratio: 16/9.4; overflow: hidden; color: #f4ead8; } .qc img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s var(--ease); } .qc button::after { content: ''; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(10,7,5,.9), transparent 75%); } .qc button:hover img { transform: scale(1.05); } .qc span { position: absolute; z-index: 1; left: 16px; right: 16px; bottom: 13px; } .qc b { display: block; font: 480 1.3rem/1.15 var(--serif); } .qc small { color: #cdbd9f; } @media (min-width: 900px) { .mix { grid-column: span 2; aspect-ratio: auto !important; } } .pl { max-width: 760px; margin: 0 auto; } .qi { width: 100%; max-height: 420px; object-fit: cover; } .qg { max-width: 210px; margin: 0 auto; } .qt { max-width: 520px; } caption { text-align: left; } .good { color: var(--good); } h1 { font-size: clamp(2.6rem, 8vw, 4.6rem); }</style>
