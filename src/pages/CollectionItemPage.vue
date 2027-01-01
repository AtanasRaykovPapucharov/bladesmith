<template>
  <q-page v-if="k" class="wrap page-pad"><PageHead :title="l(k.name)" back="/collection" :back-label="t('col.title')" :lede="[l(k.maker), l(k.model), k.year].filter(Boolean).join(', ')"><template #actions><button class="btn btn-s" :aria-pressed="k.favourite" @click="store.toggleFavourite(k.id)"><q-icon :name="k.favourite ? icons.star : icons.favorite" size="18px" />{{ k.favourite ? t('cat.unfav') : t('cat.fav') }}</button><button class="btn btn-s" @click="form = true"><q-icon :name="icons.edit" size="18px" />{{ t('common.edit') }}</button><button class="btn btn-s danger" @click="del"><q-icon :name="icons.trash" size="18px" />{{ t('common.delete') }}</button></template></PageHead>
    <div class="phx"><PhotoImg :id="k.photos[at] || ''" :art="k.art" :alt="l(k.name)" /></div><p v-if="!k.photos.length && k.art" class="caption">{{ t('common.render') }}. <router-link to="/photography">{{ t('col.photoGuide') }}</router-link></p>
    <div v-if="k.photos.length > 1" class="ts"><button v-for="(id, i) in k.photos" :key="id" class="plain" :aria-pressed="i === at" @click="at = i"><PhotoImg :id="id" :alt="String(i + 1)" /></button></div>
    <div class="split q-mt-xl"><div><h2>{{ t('col.specs') }}</h2><dl class="dl q-mt-md"><template v-for="r in specs" :key="r[0]"><dt>{{ t('col.' + r[0]) }}</dt><dd>{{ r[1] || t('common.none') }}</dd></template></dl></div><div><h2>{{ t('col.money') }}</h2><dl class="dl q-mt-md"><template v-for="r in deal" :key="r[0]"><dt>{{ t('col.' + r[0]) }}</dt><dd>{{ r[1] || t('common.none') }}</dd></template></dl><template v-if="k.notes"><h2 class="q-mt-xl">{{ t('col.notes') }}</h2><p class="no">{{ l(k.notes) }}</p></template></div></div>
    <KnifeForm v-model="form" :edit="k" /></q-page>
  <q-page v-else class="wrap page-pad"><EmptyState :text="t('col.notFound')"><router-link class="btn" to="/collection">{{ t('col.title') }}</router-link></EmptyState></q-page>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
import { icons } from '@/icons'
import { useContent } from '@/composables/useContent'
import { useCollectionStore } from '@/stores/collection'
import { categories, vocab } from '@/data/knives'
import { countryName } from '@/data/countries'
import PageHead from '@/components/common/PageHead.vue'
import PhotoImg from '@/components/common/PhotoImg.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import KnifeForm from '@/components/collection/KnifeForm.vue'
const p = defineProps({ id: String }); const { t, l, money, num, date, locale } = useContent(); const $q = useQuasar(); const router = useRouter(); const store = useCollectionStore(); const k = computed(() => store.byId(p.id)); const form = ref(false); const at = ref(0)
const mm = (v) => v ? num(v) + ' ' + t('common.mm') : ''
const specs = computed(() => [['category', l(categories.find(c => c.id === k.value.category)?.name)], ['steel', l(k.value.steel)], ['handle', l(k.value.handle)], ['construction', l(vocab.construction[k.value.construction])], ['finish', k.value.finish && t('col.finishes.' + k.value.finish)], ['bladeLength', mm(k.value.bladeLength)], ['overallLength', mm(k.value.overallLength)], ['thickness', mm(k.value.thickness)], ['weight', k.value.weight && num(k.value.weight) + ' ' + t('common.g')]])
const deal = computed(() => [['country', countryName(k.value.country, locale.value)], ['year', k.value.year], ['acquired', date(k.value.acquired)], ['price', k.value.price && money(k.value.price)], ['value', k.value.value && money(k.value.value)], ['change', k.value.price && k.value.value ? `${k.value.value >= k.value.price ? '+' : '−'}${num(Math.abs((k.value.value / k.value.price - 1) * 100), { maximumFractionDigits: 0 })} %` : '']])
const del = () => $q.dialog({ title: t('common.delete'), message: t('col.deleteAsk', { name: l(k.value.name) }), cancel: t('common.cancel'), ok: { label: t('common.delete'), color: 'negative' } }).onOk(async () => { const id = k.value.id; await router.push('/collection'); store.remove(id); $q.notify(t('col.deleted')) })
</script>
<style scoped>.phx { background: var(--sunk); height: min(64vh, 620px); } .phx :deep(img) { width: 100%; height: 100%; object-fit: cover; } .ts { display: flex; gap: 8px; margin-top: 10px; overflow-x: auto; } .ts button { width: 104px; height: 74px; flex: none; opacity: .6; } .ts button[aria-pressed='true'] { opacity: 1; outline: 2px solid var(--brass); outline-offset: -2px; } .ts :deep(img) { width: 100%; height: 100%; object-fit: cover; } .no { font: 400 1.2rem/1.5 var(--serif); margin-top: 12px; white-space: pre-line; } @media (max-width: 600px) { .phx { height: auto; aspect-ratio: 3 / 2; } }</style>
