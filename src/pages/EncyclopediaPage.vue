<template>
  <q-page class="wrap page-pad">
    <PageHead :title="t('enc.title')" :lede="t('enc.lede')" />
    <div class="rowx flt"><SearchBox v-model="q" /><FilterSelect v-model="kind" :label="t('src.labels')" :options="kinds" /></div>
    <div class="chips q-my-md"><button class="chip" :aria-pressed="!sec" @click="sec = ''">{{ t('common.all') }}</button><button v-for="s in sections" :key="s.id" class="chip" :aria-pressed="sec === s.id" @click="sec = s.id">{{ l(s.name) }}</button></div>
    <p class="mute small">{{ t('enc.readCount', { a: user.seen.articles.length, b: articles.length }) }}</p>
    <section v-for="g in groups" :key="g.id" class="section gs"><div class="sec-head"><h2>{{ l(g.name) }}</h2></div>
      <div class="arts"><router-link v-for="a in g.items" :key="a.id" :to="'/encyclopedia/' + a.id" class="ar"><img :src="image(a.img)" alt="" loading="lazy"><span><b>{{ l(a.title) }}</b><em>{{ l(a.intro) }}</em><span class="meta"><KindTag :kind="a.kind" /><span v-if="user.seen.articles.includes(a.id)" class="rd"><q-icon :name="icons.check" size="16px" /> {{ t('enc.read') }}</span></span></span></router-link></div></section>
    <EmptyState v-if="!groups.length" :text="t('common.noResults', { q })"><button class="btn" @click="q = ''; kind = ''; sec = ''">{{ t('common.clear') }}</button></EmptyState>
  </q-page>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { icons } from '@/icons'
import { image } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { useUserStore } from '@/stores/user'
import { articles, sections } from '@/data/encyclopedia'
import PageHead from '@/components/common/PageHead.vue'
import SearchBox from '@/components/common/SearchBox.vue'
import FilterSelect from '@/components/common/FilterSelect.vue'
import KindTag from '@/components/common/KindTag.vue'
import EmptyState from '@/components/common/EmptyState.vue'
const { t, l } = useContent(); const user = useUserStore(); const q = ref(''); const sec = ref(useRoute().query.section || ''); const kind = ref('')
const kinds = computed(() => ['fact', 'typical', 'craft', 'interpretation'].map(k => ({ value: k, label: t('kind.' + k) })))
const groups = computed(() => {
  const s = q.value.trim().toLowerCase()
  const hit = (a) => (!sec.value || a.section === sec.value) && (!kind.value || a.kind === kind.value) && (!s || [a.title, a.intro, ...a.body].some(x => l(x).toLowerCase().includes(s)))
  return sections.map(g => ({ ...g, items: articles.filter(a => a.section === g.id && hit(a)) })).filter(g => g.items.length)
})
</script>
<style scoped>.flt { align-items: flex-end; } .gs { margin-top: 44px; } .arts { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 400px), 1fr)); gap: 0 44px; } .ar { display: grid; grid-template-columns: 132px 1fr; gap: 18px; padding: 16px 0; border-top: 1px solid var(--line-soft); color: inherit; text-decoration: none; } .ar img { width: 132px; height: 96px; object-fit: cover; } .ar b { font: 480 1.2rem/1.2 var(--serif); display: block; } .ar:hover b { color: var(--brass); } .ar em { font-style: normal; color: var(--mute); font-size: .92rem; line-height: 1.42; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin: 5px 0 7px; } .meta { display: flex; gap: 16px; flex-wrap: wrap; } .rd { color: var(--good); font-size: .84rem; } @media (max-width: 480px) { .ar { grid-template-columns: 92px 1fr; gap: 14px; } .ar img { width: 92px; height: 78px; } }</style>
