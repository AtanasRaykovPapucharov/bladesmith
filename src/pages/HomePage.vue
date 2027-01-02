<template>
  <q-page>
    <section class="hero">
      <img class="bg" :src="image('images/hero')" alt="" fetchpriority="high" decoding="async">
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

      <HomeMore />
    </div>
    <div style="height: 90px" />
  </q-page>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { image } from '@/utils/images'
import { whenIdle } from '@/utils/idle'
import { useContent } from '@/composables/useContent'
import { useBookStore } from '@/stores/book'
import { chapters } from '@/data/chapters/meta'
import DrawerCabinet from '@/components/story/DrawerCabinet.vue'

// Everything below the cabinet draws on the whole library, so it arrives after the first screen.
const HomeMore = defineAsyncComponent(() => whenIdle().then(() => import('@/components/common/HomeMore.vue')))
const { t, l } = useContent(); const book = useBookStore()
const allDone = computed(() => book.done.length === chapters.length)
const cur = computed(() => book.currentChapter)
</script>

<style scoped>
.hero { position: relative; isolation: isolate; min-height: min(78vh, 720px); background: #0c0907; overflow: hidden; color: #f4ead8; display: flex; align-items: flex-end; } .hero::before { content: ''; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(12,9,7,.96) 0%, rgba(12,9,7,.62) 38%, transparent 72%); }
.inner { position: relative; width: 100%; padding-bottom: clamp(28px, 5vw, 56px); } .hero h1 { font-size: clamp(2.5rem, 6.6vw, 5.2rem); line-height: 1; max-width: 13ch; letter-spacing: -.018em; } .sub { font: 400 clamp(1.08rem, 1.7vw, 1.34rem)/1.45 var(--serif); max-width: 46ch; margin: 18px 0 26px; color: #ddcfb7; } .cta .btn { min-height: 52px; font-size: 1.05rem; background: #d3a55a; border-color: #d3a55a; color: #17120c; } .cta .btn:hover { background: #f4ead8; border-color: #f4ead8; } .now { color: #cdbd9f; }
.first { margin-top: 52px; }
.bg { position: absolute; z-index: -1; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 62% 40%; }
@media (max-width: 900px) { .hero { min-height: 560px; } }
</style>
