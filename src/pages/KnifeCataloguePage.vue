<template>
  <q-page class="wrap page-pad">
    <PageHead :title="t('cat.title')" :lede="t('cat.lede')" />
    <div class="rowx fl"><SearchBox v-model="f.q" /><FilterSelect v-model="f.cat" :label="t('cat.category')" :options="opts.cat" /><FilterSelect v-model="f.status" :label="t('cat.status')" :options="opts.status" /><FilterSelect v-model="f.region" :label="t('cat.region')" :options="opts.region" /><FilterSelect v-model="sort" :label="t('common.sort')" :all-label="t('cat.sortDefault')" :options="[{ value: 'name', label: t('cat.sortName') }, { value: 'blade', label: t('cat.sortBlade') }]" /></div>
    <div class="rowx between q-my-lg"><span class="mute">{{ t('common.results', { n: list.length }, list.length) }}</span><div class="chips"><button class="chip" :aria-pressed="f.fav" @click="f.fav = !f.fav">{{ t('cat.favOnly') }}</button><button v-if="active" class="chip" @click="reset">{{ t('common.clear') }}</button><router-link v-if="store.compare.length" to="/compare?tab=compare" class="chip" style="text-decoration: none">{{ t('cat.goCompare') }} ({{ store.compare.length }})</router-link></div></div>
    <div v-if="list.length" class="grid g3">
      <div v-for="k in list" :key="k.id" class="cd"><KnifeTile :knife="k" status /><div class="ac"><button class="iconbtn" :class="{ on: store.isFavourite(k.id) }" :aria-pressed="store.isFavourite(k.id)" :aria-label="store.isFavourite(k.id) ? t('cat.unfav') : t('cat.fav')" @click="store.toggleFavourite(k.id)"><q-icon :name="store.isFavourite(k.id) ? icons.star : icons.favorite" /></button><button class="iconbtn" :class="{ on: store.compare.includes(k.id) }" :aria-pressed="store.compare.includes(k.id)" :aria-label="store.compare.includes(k.id) ? t('cat.uncmp') : t('cat.cmp')" @click="cmp(k.id)"><q-icon :name="icons.compare" /></button></div></div>
    </div>
    <EmptyState v-else :text="t('cat.empty')"><button class="btn" @click="reset">{{ t('common.clear') }}</button></EmptyState>
  </q-page>
</template>
<script setup>
import { computed, reactive, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useRoute } from 'vue-router'
import { icons } from '@/icons'
import { useContent } from '@/composables/useContent'
import { useKnivesStore } from '@/stores/knives'
import { vocab } from '@/data/knives'
import PageHead from '@/components/common/PageHead.vue'
import SearchBox from '@/components/common/SearchBox.vue'
import FilterSelect from '@/components/common/FilterSelect.vue'
import KnifeTile from '@/components/common/KnifeTile.vue'
import EmptyState from '@/components/common/EmptyState.vue'
const { t, l } = useContent(); const $q = useQuasar(); const store = useKnivesStore()
const blank = { q: '', cat: '', status: '', region: '', fav: false }; const f = reactive({ ...blank, cat: useRoute().query.cat || '' }); const sort = ref('')
const active = computed(() => Object.keys(blank).some(k => f[k] !== blank[k])); const reset = () => Object.assign(f, blank)
const voc = (o) => Object.entries(o).map(([value, v]) => ({ value, label: l(v) }))
const opts = computed(() => ({ cat: store.categories.map(c => ({ value: c.id, label: l(c.name) })), status: voc(vocab.status), region: voc(vocab.region) }))
const list = computed(() => {
  const s = f.q.trim().toLowerCase()
  const r = store.all.filter(k => (!f.cat || k.cat === f.cat) && (!f.status || k.status === f.status) && (!f.region || k.region === f.region) && (!f.fav || store.isFavourite(k.id)) && (!s || [k.name, k.origin, k.steelText, k.handleText, k.sig].some(x => l(x).toLowerCase().includes(s))))
  if (sort.value === 'name') r.sort((a, b) => l(a.name).localeCompare(l(b.name))); if (sort.value === 'blade') r.sort((a, b) => a.blade[1] - b.blade[1])
  return r
})
const cmp = (id) => { if (!store.toggleCompare(id)) $q.notify(t('cat.cmpFull')) }
</script>
<style scoped>.fl { align-items: flex-end; } .cd { position: relative; } .ac { position: absolute; top: 8px; right: 8px; display: flex; gap: 4px; } .ac .iconbtn { background: rgba(14,11,9,.66); color: #e5d8bf; } .ac .iconbtn:hover { border-color: #d3a55a; } .ac .on { color: #17120c; background: #d3a55a; }</style>
