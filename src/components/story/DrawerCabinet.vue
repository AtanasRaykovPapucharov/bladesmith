<template>
  <div class="cab" :style="{ '--wood': `url(${image('images/wood')})` }">
    <component :is="book.isUnlocked(c.id) ? 'router-link' : 'div'" v-for="c in chapters" :key="c.id" v-bind="book.isUnlocked(c.id) ? { to: '/read/' + c.id } : { 'aria-disabled': true, title: t('book.lockedHint', { n: c.n - 1 }) }" class="dr" :class="{ done: book.isDone(c.id), now: isNow(c), shut: !book.isUnlocked(c.id) }">
      <span v-if="book.isDone(c.id)" class="in"><img :src="image(knifeById[c.reward].img)" alt="" loading="lazy"></span>
      <span class="front">
        <span class="plate"><b class="num">{{ c.n }}</b><span>{{ l(c.era) }}</span></span>
        <span class="knob" />
        <span class="ttl">{{ book.isUnlocked(c.id) ? l(c.title) : '' }}</span>
        <span v-if="isNow(c)" class="bar"><i :style="{ width: book.chapterPercent(c.id) + '%' }" /></span>
      </span>
      <span class="sr">{{ book.isDone(c.id) ? t('book.open') : book.isUnlocked(c.id) ? t('book.current') : t('book.closed') }}</span>
    </component>
  </div>
</template>

<script setup>
import { chapters } from '@/data/chapters'
import { knifeById } from '@/data/knives'
import { image } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { useBookStore } from '@/stores/book'

const { t, l } = useContent(); const book = useBookStore()
const isNow = (c) => book.isUnlocked(c.id) && !book.isDone(c.id)
</script>

<style scoped>
.cab { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; padding: 14px; background: linear-gradient(rgba(16,9,5,.62), rgba(16,9,5,.62)), var(--wood) center / cover; border: 1px solid #070403; box-shadow: inset 0 0 50px rgba(0,0,0,.6), 0 24px 60px rgba(0,0,0,.35); }
.dr { position: relative; height: 166px; display: block; text-decoration: none; color: #f1e4cc; background: #080504; box-shadow: inset 0 3px 12px #000; }
.in { position: absolute; inset: 0 7px 68px; overflow: hidden; } .in img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 52%; filter: brightness(.95); }
.in::after { content: ''; position: absolute; inset: 0; box-shadow: inset 0 16px 20px -6px #000, inset 0 -6px 12px rgba(0,0,0,.6); }
.front { position: absolute; inset: 0; background: linear-gradient(rgba(255,220,170,.1), transparent 12%, transparent 84%, rgba(0,0,0,.45)), linear-gradient(rgba(20,10,4,.18), rgba(20,10,4,.18)), var(--wood); background-size: auto, auto, 900px; background-position: 0 0, 0 0, 55% 55%; outline: 1px solid rgba(0,0,0,.75); outline-offset: -1px; box-shadow: 0 2px 5px rgba(0,0,0,.6), inset 0 0 0 7px rgba(0,0,0,.12), inset 0 0 0 8px rgba(255,214,150,.1); transition: transform .45s var(--ease), filter .25s; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 9px; padding: 10px; }
.dr:nth-child(3n) .front { background-position: 0 0, 0 0, 30% 70%; } .dr:nth-child(3n+1) .front { background-position: 0 0, 0 0, 80% 10%; } .dr:nth-child(4n) .front { background-position: 0 0, 0 0, 0 40%; }
.done .ttl { font-size: .92rem; line-height: 1.08; } .done .front { inset: auto 0 0; height: 92px; padding: 6px 10px; transform: translateY(4px) scale(1.018); box-shadow: 0 -10px 18px rgba(0,0,0,.75), 0 8px 18px rgba(0,0,0,.7); gap: 5px; }
a.dr:hover .front { filter: brightness(1.16); } a.dr:not(.done):hover .front { transform: translateY(5px) scale(1.018); } .shut .front { filter: brightness(.62) saturate(.8); }
.plate { display: inline-flex; gap: 9px; align-items: baseline; max-width: 96%; padding: 4px 12px 3px; color: #231707; background: linear-gradient(170deg, #e2bd78, #b98a41 55%, #d2a75d); box-shadow: 0 1px 2px rgba(0,0,0,.7), inset 0 0 0 1px rgba(70,42,8,.35); font-size: .84rem; line-height: 1.3; } .plate b { font: 600 1.05rem/1 var(--serif); } .plate span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.knob { width: 20px; height: 20px; border-radius: 50%; background: radial-gradient(circle at 35% 28%, #ffe5ab, #b78636 48%, #50340d 90%); box-shadow: 0 4px 6px rgba(0,0,0,.65); flex: none; } .done .knob { width: 15px; height: 15px; }
.ttl { font: 480 1rem/1.15 var(--serif); text-align: center; text-shadow: 0 1px 3px #000, 0 0 12px #000; min-height: 1.1em; }
.bar { position: absolute; left: 14px; right: 14px; bottom: 11px; height: 3px; background: rgba(0,0,0,.5); } .bar i { display: block; height: 100%; background: #e2b768; }
.now { outline: 2px solid #e0b466; outline-offset: 2px; z-index: 1; } .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (max-width: 900px) { .cab { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 620px) { .cab { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 9px; gap: 8px; } .dr { height: 142px; } .ttl { font-size: .93rem; } .plate { font-size: .76rem; gap: 6px; padding: 4px 8px 3px; } }
</style>
