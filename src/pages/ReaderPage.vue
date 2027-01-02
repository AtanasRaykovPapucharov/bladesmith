<template>
  <q-page v-if="ch" class="rd" :class="{ echo: scene.echo }">
    <header class="tp"><router-link to="/book" class="iconbtn" :aria-label="t('reader.exit')"><q-icon :name="icons.back" /></router-link><span class="tt"><b>{{ ch.n }}. {{ l(ch.title) }}</b><small>{{ l(ch.period) }}</small></span><VirtueRow compact />
      <button class="iconbtn" :aria-label="t('reader.settings')"><q-icon :name="icons.textSize" /><q-menu anchor="bottom right" self="top right"><div class="set"><p>{{ t('reader.size') }}</p><div class="chips"><button v-for="(s, i) in ['small', 'medium', 'large']" :key="s" class="chip" :aria-pressed="user.reading.size === i" @click="user.reading.size = i">{{ t('reader.' + s) }}</button></div><p>{{ t('reader.width') }}</p><div class="chips"><button v-for="w in ['narrow', 'normal']" :key="w" class="chip" :aria-pressed="user.reading.width === w" @click="user.reading.width = w">{{ t('reader.' + w) }}</button></div><p>{{ t('common.theme') }}</p><div class="chips"><button class="chip" :aria-pressed="$q.dark.isActive" @click="app.setTheme('dark')">{{ t('prof.dark') }}</button><button class="chip" :aria-pressed="!$q.dark.isActive" @click="app.setTheme('light')">{{ t('prof.light') }}</button></div></div></q-menu></button>
      <i class="ln" :style="{ width: book.chapterPercent(ch.id) + '%' }" /></header>

    <transition name="page" mode="out-in">
      <article :key="sceneId" class="sc" :class="[user.reading.width, 's' + user.reading.size]">
        <div v-if="showImg" class="im"><img :src="image(endImg || scene.img || ch.img)" :alt="l(ch.era)"><span class="caption">{{ t('common.render') }}</span></div>
        <div class="col">
          <p v-if="scene.echo" class="et"><q-icon :name="icons.article" size="18px" />{{ scene.kicker ? l(scene.kicker) : t('reader.echo') }} <KindTag kind="fiction" /></p>
          <p v-else-if="scene.type === 'challenge'" class="et">{{ t('reader.challenge') }}</p>
          <p v-else-if="scene.type === 'check'" class="et">{{ t('reader.check') }}</p>
          <h1 ref="head" tabindex="-1">{{ l(ending ? ending.title : scene.title) }}</h1>

          <div v-if="paras.length" class="tx"><p v-for="(p, i) in paras" :key="i">{{ l(p) }}</p></div>

          <aside v-if="scene.info" class="nf"><div class="rowx between"><h4>{{ l(scene.info.title) }}</h4><KindTag :kind="scene.info.kind" /></div><p>{{ l(scene.info.text) }}</p></aside>

          <div v-for="d in finds" :key="d.id" class="fd"><img v-bind="pic(d.img, '116px')" alt=""><div><span class="brass small">{{ t('reader.found') }}, {{ t('book.kinds.' + d.kind).toLowerCase() }}</span><b>{{ l(d.name) }}</b><p>{{ l(d.text) }}</p></div></div>

          <ChallengeBox v-if="scene.type === 'challenge'" :scene="scene" @record="(ok, first) => book.record(ch.id, sceneId, ok, first)" @next="go(scene.next)" />

          <template v-else-if="scene.type === 'check'"><QuestionBlock :q="scene" @answer="ok => { book.record(ch.id, sceneId, ok, true); answered = true }" /><button v-if="answered" class="btn solid nx" @click="go(scene.next)">{{ t('reader.continue') }}</button></template>

          <div v-else-if="choices.length" class="ch"><h2>{{ scene.echo ? t('reader.chooseEcho') : t('reader.choose') }}</h2>
            <button v-for="c in choices" :key="c.i" :disabled="!c.ok" @click="choose(c)"><span>{{ l(c.t) }}</span><small v-if="!c.ok"><q-icon :name="icons.lock" size="15px" /> {{ l(c.locked) }}</small><small v-else-if="prev === c.i">{{ t('reader.chosen') }}</small></button></div>

          <section v-else-if="scene.type === 'end'" class="rw">
            <p class="et">{{ ending ? t('reader.finale') : t('reader.chapterDone', { n: ch.n }) }}</p>
            <router-link :to="'/catalogue/' + reward.id" class="rk"><img :src="image(reward.img)" :alt="l(reward.name)"><span><small>{{ t('reader.reward') }}</small><b>{{ l(reward.name) }}</b></span></router-link>
            <p v-if="ending" class="mute">{{ t('reader.otherEnd') }}</p>
            <div class="rowx"><router-link v-if="nextCh" class="btn solid" :to="'/read/' + nextCh.id">{{ t('reader.nextChapter', { n: nextCh.n }) }}</router-link><router-link v-else class="btn solid" to="/book">{{ t('reader.allDone') }}</router-link><button class="btn" @click="replay">{{ t('reader.replay') }}</button></div>
          </section>

          <button v-else class="btn solid nx" @click="go(scene.next)">{{ t('reader.continue') }}</button>
        </div>
      </article>
    </transition>
  </q-page>
  <q-page v-else class="wrap page-pad"><h1>{{ t('reader.locked') }}</h1><router-link class="btn solid q-mt-lg" to="/book">{{ t('reader.exit') }}</router-link></q-page>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
import { useMeta, useQuasar } from 'quasar'
import { icons } from '@/icons'
import { confirm } from '@/utils/confirm'
import { image, pic } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { useBookStore } from '@/stores/book'
import { useUserStore } from '@/stores/user'
import { useAppStore } from '@/stores/app'
import { chapters } from '@/data/chapters/meta'
import { loadChapter, loadedChapter } from '@/data/chapters/load'
import { discoveryById } from '@/data/chapters/discoveries'
import { endings, epilogueNotes } from '@/data/chapters/endings'
import { meets } from '@/data/chapters/rules'
import { knifeById } from '@/data/knives'
import KindTag from '@/components/common/KindTag.vue'
import VirtueRow from '@/components/story/VirtueRow.vue'
import ChallengeBox from '@/components/story/ChallengeBox.vue'
import QuestionBlock from '@/components/story/QuestionBlock.vue'

const props = defineProps({ id: { type: String, required: true } })
const $q = useQuasar(); const { t, l } = useContent()
const book = useBookStore(); const user = useUserStore(); const app = useAppStore()
const ch = book.isUnlocked(props.id) ? loadedChapter(props.id) : null
useMeta(() => ch ? { title: `${ch.n}. ${l(ch.title)}` } : {})
const sceneId = ref(ch ? (ch.scenes[book.scene[ch.id]] ? book.scene[ch.id] : ch.start) : '')
const scene = computed(() => ch.scenes[sceneId.value])
const finds = ref([]); const answered = ref(false); const head = ref(null)

// Text that depends on earlier decisions is resolved when the scene opens.
const has = (f) => book.flags.includes(f)
const fits = (v) => has(v.flag) && (!v.also || has(v.also)) && !(v.not && has(v.not)) && v.notEnding !== book.ending
const ending = computed(() => scene.value.final ? endings[book.ending] : null)
const endImg = computed(() => ending.value?.img)
const paras = computed(() => ending.value
  ? [...ending.value.text, ...epilogueNotes.filter(fits).map(n => n.text)]
  : [...(scene.value.text || []), ...(scene.value.variants || []).filter(fits).map(v => v.text)])
const choices = computed(() => (scene.value.choices || []).map((c, i) => ({ ...c, i, ok: meets(c.need, book) })).filter(c => c.ok || !c.hidden))
const prev = computed(() => book.choices[`${ch.id}/${sceneId.value}`])
const showImg = computed(() => sceneId.value === ch.start || scene.value.img || scene.value.final || scene.value.type === 'end')
const reward = computed(() => knifeById[ch.reward])
const nextCh = computed(() => chapters[ch.n])

function enter (id) { sceneId.value = id; answered.value = false; finds.value = book.enter(ch.id, id).map(d => discoveryById[d]); if (scene.value.type === 'end' && nextCh.value) loadChapter(nextCh.value.id).catch(() => {}) }
async function go (id) { enter(id); await nextTick(); window.scrollTo({ top: 0 }); setTimeout(() => head.value?.focus({ preventScroll: true }), 320) }
function choose (c) { book.choose(ch.id, sceneId.value, c.i); if (c.ending) book.setEnding(c.ending); go(c.to) }
const replay = () => confirm({ title: t('reader.replay'), message: t('reader.replayAsk'), ok: t('reader.replay') }, () => { book.restartChapter(ch.id); go(ch.start) })
if (ch) enter(sceneId.value)
</script>

<style scoped>
.rd { transition: background .6s; } .rd.echo { background: var(--sunk); }
.tp { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; gap: 14px; height: 62px; padding: 0 16px; background: var(--bg); border-bottom: 1px solid var(--line-soft); } .tt { flex: 1; min-width: 0; line-height: 1.2; } .tt b { display: block; font: 480 1.06rem var(--serif); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .tt small { display: block; color: var(--mute); font-size: .82rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .ln { position: absolute; left: 0; bottom: -1px; height: 2px; background: var(--brass); transition: width .6s var(--ease); }
.set { padding: 18px; width: 290px; } .set p { margin: 14px 0 8px; font-size: .88rem; color: var(--mute); } .set p:first-child { margin-top: 0; }
.im { position: relative; height: min(52vh, 480px); overflow: hidden; } .im img { width: 100%; height: 100%; object-fit: cover; } .im::after { content: ''; position: absolute; inset: 55% 0 0; background: linear-gradient(transparent, var(--bg)); } .im .caption { position: absolute; right: 16px; top: 8px; color: #e9dcc3; text-shadow: 0 1px 4px #000; z-index: 1; }
.col { --w: 660px; max-width: calc(var(--w) + 2 * var(--gutter)); margin: 0 auto; padding: clamp(28px, 5vw, 56px) var(--gutter) 110px; position: relative; } .im + .col { margin-top: -70px; z-index: 2; } .narrow .col { --w: 540px; }
h1 { font-size: clamp(2rem, 5vw, 2.9rem); margin-bottom: 24px; outline: none; }
.et { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; color: var(--brass); margin-bottom: 10px; font-size: .95rem; }
.tx { font-family: var(--serif); font-size: var(--fs); line-height: 1.66; hanging-punctuation: first; } .s0 { --fs: 1.1rem; } .s1 { --fs: 1.25rem; } .s2 { --fs: 1.48rem; } .tx p { margin-bottom: 1.05em; text-wrap: pretty; } .echo .tx { font-style: italic; font-variation-settings: 'wght' 420; }
.sc:not(:has(.et)) .tx p:first-child::first-letter { font-size: 3.35em; line-height: .84; float: left; padding: .06em .09em 0 0; color: var(--brass); }
.nf { margin: 34px 0 8px; padding: 18px 20px; background: var(--surface); border-left: 3px solid var(--brass-deep); font-size: .97rem; } .nf h4 { margin: 0; } .nf .rowx { margin-bottom: 8px; }
.fd { display: grid; grid-template-columns: 116px 1fr; gap: 18px; align-items: center; margin-top: 24px; border: 1px solid var(--brass-deep); background: var(--surface); } .fd img { width: 100%; height: 100%; min-height: 100px; object-fit: cover; } .fd > div { padding: 12px 16px 12px 0; } .fd b { display: block; font: 480 1.2rem var(--serif); } .fd p { color: var(--mute); font-size: .93rem; }
.nx { margin-top: 34px; min-height: 52px; padding-inline: 34px; }
.ch { margin-top: 42px; } .ch h2 { font-size: 1.3rem; margin-bottom: 14px; } .ch button { display: block; width: 100%; text-align: left; padding: 18px 20px; background: var(--surface); border: 1px solid var(--line); border-bottom-width: 0; color: var(--ink); font: 420 1.13rem/1.4 var(--serif); cursor: pointer; transition: background .18s, padding .25s var(--ease); } .ch button:last-child { border-bottom-width: 1px; } .ch button:not(:disabled):hover { background: var(--raised); padding-left: 28px; box-shadow: inset 4px 0 0 var(--brass); } .ch button:disabled { color: var(--mute); cursor: not-allowed; } .ch small { display: block; margin-top: 5px; font: 400 .88rem var(--sans); color: var(--mute); }
.rw { margin-top: 44px; border-top: 1px solid var(--line); padding-top: 26px; } .rk { position: relative; display: block; color: #f4ead8; margin: 12px 0 24px; } .rk img { width: 100%; aspect-ratio: 16/8.4; object-fit: cover; } .rk span { position: absolute; left: 20px; bottom: 16px; text-shadow: 0 2px 10px #000; } .rk small { display: block; font-size: .9rem; } .rk b { font: 480 1.7rem/1.1 var(--serif); }
@media (max-width: 520px) { .tp { gap: 8px; padding: 0 6px; } .fd { grid-template-columns: 84px 1fr; } .im { height: 40vh; } }
</style>
