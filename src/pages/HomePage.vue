<template>
  <q-page>
    <section class="hero" :style="{ backgroundImage: `url(${image('images/hero')})` }">
      <div class="wrap inner">
        <h1>{{ t('app.title') }}</h1>
        <p class="sub">{{ t('home.hero') }}</p>
        <div class="rowx cta">
          <router-link class="btn solid" :to="'/read/' + cur.id">{{ allDone ? t('home.finished') : book.started ? t('home.continue') : t('home.start') }}</router-link>
          <span class="now">{{ t('home.chapterNow', { n: cur.n, title: l(cur.title) }) }}</span>
        </div>
      </div>
    </section>

    <div class="wrap">
      <section class="section first">
        <div class="sec-head"><h2>{{ t('home.cabinet') }}</h2><router-link to="/book">{{ t('book.progress') }} {{ book.percent }} %</router-link></div>
        <p class="lede q-mb-lg">{{ t('home.cabinetText') }}</p>
        <DrawerCabinet />
      </section>

      <section class="section">
        <div class="sec-head"><h2>{{ t('home.today') }}</h2></div>
        <div class="today">
          <router-link :to="'/catalogue/' + blade.id" class="tile big"><div class="shot"><img :src="image(blade.img)" :alt="l(blade.name)"></div><p class="k">{{ t('home.blade') }}</p><h3>{{ l(blade.name) }}</h3><p>{{ l(blade.sig) }}</p></router-link>
          <ul class="list-rule side">
            <li><router-link :to="{ path: '/steel-lab', query: { s: steel.id } }"><span class="k">{{ t('home.steel') }}</span><b>{{ steel.name }}</b><span class="tx">{{ l(steel.note) }}</span></router-link></li>
            <li><router-link :to="{ path: '/makers', query: { m: maker.id } }"><span class="k">{{ t('home.master') }}</span><b>{{ l(maker.name) }}</b><span class="tx">{{ l(maker.text) }}</span></router-link></li>
            <li><span class="k">{{ t('home.wisdom') }}</span><blockquote>{{ l(wise) }}</blockquote></li>
            <li><span class="k">{{ t('home.fact') }}</span><span class="tx ink">{{ l(fact) }}</span></li>
          </ul>
        </div>
      </section>

      <section class="section">
        <div class="sec-head"><h2>{{ t('home.techniques') }}</h2><router-link to="/encyclopedia">{{ t('common.seeAll') }}</router-link></div>
        <div class="grid of3">
          <router-link v-for="a in techniques" :key="a.id" :to="'/encyclopedia/' + a.id" class="tile"><div class="shot"><img :src="image(a.img)" alt="" loading="lazy"></div><h3>{{ l(a.title) }}</h3><p>{{ l(a.intro) }}</p></router-link>
        </div>
        <router-link v-if="academy.next" :to="'/academy/' + academy.next.id" class="lesson"><span class="k">{{ t('home.lesson') }}</span><b>{{ l(academy.next.title) }}</b><span class="mute">{{ l(academy.next.goal) }}</span><q-icon :name="icons.forward" size="22px" /></router-link>
        <p v-else class="lede">{{ t('home.lessonsDone') }}</p>
      </section>

      <section class="section">
        <div class="sec-head"><h2>{{ t('home.mine') }}</h2><router-link to="/collection">{{ t('home.goCollection') }}</router-link></div>
        <div class="mine">
          <dl class="dl"><dt>{{ t('home.knives') }}</dt><dd class="big num">{{ col.items.length }}</dd><dt>{{ t('home.value') }}</dt><dd class="big num">{{ money(col.totalValue) }}</dd><dt>{{ t('prof.progress') }}</dt><dd>{{ l(ach.rank.name) }}, {{ t('prof.xp', { n: ach.xp }) }}</dd></dl>
          <div><h3>{{ t('home.found') }}</h3>
            <ul v-if="found.length" class="finds"><li v-for="d in found" :key="d.id"><img :src="image(d.img)" alt="" loading="lazy"><span><b>{{ l(d.name) }}</b><small>{{ t('book.kinds.' + d.kind) }}</small></span></li></ul>
            <p v-else class="mute">{{ t('home.noFound') }}</p></div>
          <div><h3>{{ t('home.recent') }}</h3>
            <ul v-if="ach.recent.length" class="finds"><li v-for="a in ach.recent.slice(0, 3)" :key="a.id"><q-icon :name="icons[a.icon]" size="26px" class="brass" /><span><b>{{ l(a.name) }}</b><small>{{ l(a.text) }}</small></span></li></ul>
            <p v-else class="mute">{{ t('home.noRecent') }}</p></div>
        </div>
      </section>
    </div>
    <div style="height: 90px" />
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { icons } from '@/icons'
import { image } from '@/utils/images'
import { pickOfDay } from '@/utils/day'
import { useContent } from '@/composables/useContent'
import { useBookStore } from '@/stores/book'
import { useKnivesStore } from '@/stores/knives'
import { useSteelStore } from '@/stores/steel'
import { useAcademyStore } from '@/stores/academy'
import { useCollectionStore } from '@/stores/collection'
import { useAchievementStore } from '@/stores/achievement'
import { makers, wisdom, facts } from '@/data/culture'
import { articleById } from '@/data/encyclopedia'
import { chapters } from '@/data/chapters'
import DrawerCabinet from '@/components/story/DrawerCabinet.vue'

const { t, l, money } = useContent()
const book = useBookStore(); const academy = useAcademyStore(); const col = useCollectionStore(); const ach = useAchievementStore()
const allDone = computed(() => book.done.length === chapters.length)
const cur = computed(() => book.currentChapter)
const blade = pickOfDay(useKnivesStore().all, 3); const steel = pickOfDay(useSteelStore().all, 1); const maker = pickOfDay(makers, 2); const wise = pickOfDay(wisdom); const fact = pickOfDay(facts, 5)
const techniques = ['traditional-forging', 'grinding', 'sharpening'].map(x => articleById[x])
const found = computed(() => book.foundItems.slice(-3).reverse())
</script>

<style scoped>
.hero { position: relative; min-height: min(78vh, 720px); background-size: cover; background-position: 62% 40%; color: #f4ead8; display: flex; align-items: flex-end; } .hero::before { content: ''; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(12,9,7,.96) 0%, rgba(12,9,7,.62) 38%, transparent 72%); }
.inner { position: relative; width: 100%; padding-bottom: clamp(28px, 5vw, 56px); } .hero h1 { font-size: clamp(2.5rem, 6.6vw, 5.2rem); line-height: 1; max-width: 13ch; letter-spacing: -.018em; } .sub { font: 400 clamp(1.08rem, 1.7vw, 1.34rem)/1.45 var(--serif); max-width: 46ch; margin: 18px 0 26px; color: #ddcfb7; } .cta .btn { min-height: 52px; font-size: 1.05rem; background: #d3a55a; border-color: #d3a55a; color: #17120c; } .cta .btn:hover { background: #f4ead8; border-color: #f4ead8; } .now { color: #cdbd9f; }
.first { margin-top: 52px; }
.k { color: var(--brass) !important; font-size: .88rem; margin: 0; display: block; }
.today { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 52px); } .big .k { margin-top: 14px; } .big h3 { margin-top: 2px; font-size: 1.7rem; } .big p:last-child { font-size: 1rem; }
.side { align-self: start; } .side li { padding: 15px 0; } .side a { color: inherit; text-decoration: none; display: block; } .side b { display: block; font: 480 1.28rem/1.25 var(--serif); } .side a:hover b { color: var(--brass); } .tx { color: var(--mute); font-size: .94rem; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; } .tx.ink { color: var(--ink); font-size: 1rem; } blockquote { margin: 4px 0 0; font: italic 420 1.16rem/1.38 var(--serif); }
.lesson { display: grid; grid-template-columns: auto auto 1fr auto; gap: 18px; align-items: baseline; margin-top: 34px; padding: 20px 0; border-block: 1px solid var(--line); color: var(--ink); text-decoration: none; } .lesson b { font: 480 1.3rem var(--serif); } .lesson:hover b, .lesson:hover .q-icon { color: var(--brass); } .lesson .q-icon { align-self: center; }
.mine { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(24px, 4vw, 52px); } .mine h3 { margin-bottom: 14px; } dd.big { font: 480 1.7rem/1.1 var(--serif); }
.finds { list-style: none; margin: 0; padding: 0; display: grid; gap: 13px; } .finds li { display: grid; grid-template-columns: 62px 1fr; gap: 14px; align-items: center; } .finds img { width: 62px; height: 46px; object-fit: cover; } .finds b { font-weight: 550; display: block; line-height: 1.3; } .finds small { color: var(--mute); font-size: .86rem; } .finds .q-icon { justify-self: center; }
@media (max-width: 900px) { .today, .mine { grid-template-columns: minmax(0, 1fr); } .lesson { grid-template-columns: 1fr auto; gap: 4px 14px; } .lesson .k, .lesson .mute { grid-column: 1; } .lesson .q-icon { grid-column: 2; grid-row: 1 / 4; } .hero { min-height: 560px; } }
</style>
