<template>
  <q-page class="wrap page-pad"><PageHead :title="t('time.title')" :lede="t('time.lede')" /><div class="chips q-mb-xl"><button class="chip" :aria-pressed="!era" @click="era = ''">{{ t('common.all') }}</button><button v-for="(n, id) in eras" :key="id" class="chip" :aria-pressed="era === id" @click="era = id">{{ l(n) }}</button></div>
    <ol><li v-for="e in list" :key="e.y"><div class="yr">{{ l(e.label) }}</div><div class="bd"><h3>{{ l(e.title) }}</h3><p>{{ l(e.text) }}</p><div class="rowx"><KindTag :kind="e.kind" /><router-link v-if="e.to" :to="book.isUnlocked(e.to) ? '/read/' + e.to : '/book'">{{ t('time.chapter', { n: chapterById[e.to].n }) }}: {{ l(chapterById[e.to].title) }}</router-link></div></div></li></ol></q-page>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useContent } from '@/composables/useContent'
import { useBookStore } from '@/stores/book'
import { eras, timeline } from '@/data/culture'
import { chapterById } from '@/data/chapters/meta'
import PageHead from '@/components/common/PageHead.vue'
import KindTag from '@/components/common/KindTag.vue'
const { t, l } = useContent(); const book = useBookStore(); const era = ref(''); const list = computed(() => timeline.filter(e => !era.value || e.era === era.value))
</script>
<style scoped>ol { list-style: none; margin: 0; padding: 0; } li { display: grid; grid-template-columns: 250px 1fr; position: relative; } .yr { text-align: right; white-space: nowrap; padding: 0 34px 0 0; font: 420 1.16rem/1.3 var(--serif); color: var(--brass); } .bd { position: relative; border-left: 1px solid var(--line); padding: 0 0 44px 36px; } .bd::before { content: ''; position: absolute; left: -8px; top: 5px; width: 15px; height: 15px; background: var(--bg); border: 2px solid var(--brass); transform: rotate(45deg); } .bd p { max-width: 60ch; margin: 6px 0 10px; } li:last-child .bd { border-color: transparent; } @media (max-width: 680px) { li { grid-template-columns: 1fr; } .yr { text-align: left; padding-left: 28px; border-left: 1px solid var(--line); } .bd { padding-left: 28px; } .bd::before { top: -20px; } }</style>
