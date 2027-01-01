<template>
  <q-layout view="hHh Lpr fFf">
    <a class="skip" href="#main" @click.prevent="focusMain">{{ t('app.skip') }}</a>
    <q-header class="top">
      <div class="bar">
        <button v-if="$q.screen.lt.lg" class="iconbtn" :aria-label="t('nav.menu')" @click="open = !open"><q-icon :name="icons.menu" /></button>
        <router-link to="/" class="brand"><BrandMark /><span>{{ $q.screen.lt.sm ? t('app.short') : t('app.title') }}</span></router-link>
        <div class="grow" />
        <button class="find" :aria-label="t('common.searchAll')" @click="searching = true"><q-icon :name="icons.search" size="20px" /><span class="gt-sm">{{ t('common.searchAll') }}</span></button>
        <button class="iconbtn lang" :aria-label="app.lang === 'bg' ? t('common.toEn') : t('common.toBg')" @click="app.toggleLang()">{{ app.lang === 'bg' ? 'EN' : 'БГ' }}</button>
        <button class="iconbtn" :aria-label="$q.dark.isActive ? t('common.toLight') : t('common.toDark')" @click="app.setTheme($q.dark.isActive ? 'light' : 'dark')"><q-icon :name="$q.dark.isActive ? icons.light : icons.dark" /></button>
        <router-link to="/profile" class="rank gt-xs">{{ l(ach.rank.name) }}<i :style="{ width: ach.rank.progress * 100 + '%' }" /></router-link>
      </div>
    </q-header>

    <q-drawer v-model="open" show-if-above :breakpoint="1023" :width="268" class="side">
      <nav :aria-label="t('nav.main')">
        <div v-for="g in groups" :key="g.key" class="group">
          <div v-if="g.key" class="gname">{{ t('nav.' + g.key) }}</div>
          <router-link v-for="n in g.items" :key="n.to" :to="n.to" :class="{ on: isOn(n.to) }"><q-icon :name="icons[n.icon]" size="19px" />{{ t('nav.' + n.label) }}</router-link>
        </div>
      </nav>
    </q-drawer>

    <q-page-container>
      <main id="main" tabindex="-1">
        <ErrorCatcher>
          <router-view v-slot="{ Component, route }">
            <transition name="page" mode="out-in"><component :is="Component" :key="route.fullPath" /></transition>
          </router-view>
        </ErrorCatcher>
      </main>
    </q-page-container>

    <q-footer v-if="$q.screen.lt.md" class="tabs">
      <router-link v-for="n in tabs" :key="n.to" :to="n.to" :class="{ on: isOn(n.to) }"><q-icon :name="icons[n.icon]" size="22px" /><span>{{ t('nav.' + n.label) }}</span></router-link>
    </q-footer>
    <GlobalSearch v-model="searching" />
  </q-layout>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useQuasar } from 'quasar'
import { icons } from '@/icons'
import { useContent } from '@/composables/useContent'
import { useAppStore } from '@/stores/app'
import { useAchievementStore } from '@/stores/achievement'
import BrandMark from '@/components/common/BrandMark.vue'
import GlobalSearch from '@/components/common/GlobalSearch.vue'
import ErrorCatcher from '@/components/common/ErrorCatcher.vue'

const $q = useQuasar(); const { t, l } = useContent(); const route = useRoute()
const app = useAppStore(); const ach = useAchievementStore()
const open = ref(false); const searching = ref(false)
const i = (to, label, icon) => ({ to, label, icon })
const groups = [
  { key: '', items: [i('/', 'home', 'home'), i('/book', 'book', 'book')] },
  { key: 'gKnow', items: [i('/encyclopedia', 'encyclopedia', 'encyclopedia'), i('/steel-lab', 'steelLab', 'science'), i('/materials', 'materials', 'forest'), i('/geometry', 'geometry', 'architecture'), i('/academy', 'academy', 'school'), i('/quiz', 'quiz', 'quiz'), i('/dictionary', 'dictionary', 'dictionary')] },
  { key: 'gKnives', items: [i('/catalogue', 'catalogue', 'category'), i('/compare', 'compare', 'compare'), i('/cabinet', 'cabinet', 'museum')] },
  { key: 'gCulture', items: [i('/makers', 'makers', 'groups'), i('/timeline', 'timeline', 'timeline'), i('/world', 'world', 'world'), i('/photography', 'photography', 'camera')] },
  { key: 'gMine', items: [i('/collection', 'collection', 'collection'), i('/journal', 'journal', 'journal'), i('/profile', 'profile', 'person'), i('/sources', 'sources', 'info')] }
]
const tabs = [i('/', 'tabHome', 'home'), i('/book', 'book', 'book'), i('/catalogue', 'catalogue', 'category'), i('/academy', 'academy', 'school'), i('/collection', 'tabCollection', 'collection')]
const isOn = (to) => to === '/' ? route.path === '/' : route.path.startsWith(to)
const focusMain = () => document.getElementById('main')?.focus()
const onKey = (e) => {
  if (e.key === '/' && !/input|textarea|select/i.test(e.target.tagName) && !e.target.isContentEditable) { e.preventDefault(); searching.value = true }
}
onMounted(() => window.addEventListener('keydown', onKey)); onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<style scoped>
.skip { position: fixed; top: -60px; left: 12px; z-index: 9000; background: var(--brass); color: #17120c; padding: 10px 16px; } .skip:focus { top: 12px; }
.top { border-bottom: 1px solid var(--line-soft); }
.bar { height: 64px; display: flex; align-items: center; gap: 8px; padding: 0 18px; }
.brand { display: flex; align-items: center; gap: 12px; color: var(--ink); text-decoration: none; font: 500 1.16rem/1 var(--serif); white-space: nowrap; }
.grow { flex: 1; }
.find { display: flex; align-items: center; gap: 10px; height: 40px; padding: 0 14px; border: 1px solid var(--line); background: none; color: var(--mute); cursor: pointer; font: 400 .92rem var(--sans); } .find:hover { border-color: var(--brass-deep); color: var(--ink); }
.lang { font: 600 .88rem var(--sans); }
.rank { position: relative; margin-left: 6px; padding: 9px 2px; color: var(--mute); text-decoration: none; font-size: .9rem; white-space: nowrap; } .rank::before { content: ''; position: absolute; inset: auto 0 3px; height: 1px; background: var(--line); } .rank i { position: absolute; left: 0; bottom: 2px; height: 3px; background: var(--brass); } .rank:hover { color: var(--ink); }
.side nav { padding: 14px 0 40px; }
.group { padding: 8px 0; } .gname { padding: 8px 24px 6px; color: var(--mute); font-size: .84rem; }
.side a { display: flex; align-items: center; gap: 13px; padding: 9px 24px; color: var(--ink); text-decoration: none; font-size: .97rem; border-left: 3px solid transparent; } .side a .q-icon { color: var(--mute); } .side a:hover { background: var(--raised); } .side a.on { border-color: var(--brass); background: var(--raised); } .side a.on .q-icon { color: var(--brass); }
main:focus { outline: none; } @media (max-width: 1023px) { main { padding-bottom: 20px; } }
.tabs { display: flex; border-top: 1px solid var(--line); padding-bottom: env(safe-area-inset-bottom); } .tabs a { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 2px 7px; color: var(--mute); text-decoration: none; font-size: .72rem; } .tabs span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .tabs a.on { color: var(--brass); }
@media (max-width: 599px) { .bar { padding: 0 8px; gap: 2px; } .find { border: 0; padding: 0 10px; } }
</style>
