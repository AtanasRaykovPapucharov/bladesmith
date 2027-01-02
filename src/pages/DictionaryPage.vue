<template>
  <q-page class="wrap page-pad"><PageHead :title="t('dict.title')" :lede="t('dict.lede')" /><div class="rowx" style="align-items: flex-end"><SearchBox v-model="q" /><div class="chips"><button class="chip" :aria-pressed="!g" @click="g = ''">{{ t('common.all') }}</button><button v-for="x in ['blade', 'handle', 'steel', 'process', 'tool']" :key="x" class="chip" :aria-pressed="g === x" @click="g = x">{{ t('dict.groups.' + x) }}</button></div></div>
    <p class="mute q-mt-md">{{ t('common.results', { n: list.length }, list.length) }}</p><dl v-if="list.length"><div v-for="x in list" :key="x.id"><dt>{{ l(x.term) }}<em :lang="other">{{ x.term[other] }}</em></dt><dd>{{ l(x.def) }}</dd><dd class="cp"><button class="iconbtn" :aria-label="t('dict.copy') + ': ' + l(x.term)" @click="copy(x)"><q-icon :name="icons.copy" size="19px" /></button></dd></div></dl><EmptyState v-else :text="t('common.noResults', { q })" /></q-page>
</template>
<script setup>
import { computed, ref } from 'vue'
import { copyToClipboard, useQuasar } from 'quasar'
import { useRoute } from 'vue-router'
import { icons } from '@/icons'
import { useContent } from '@/composables/useContent'
import { glossary } from '@/data/culture/glossary'
import PageHead from '@/components/common/PageHead.vue'
import SearchBox from '@/components/common/SearchBox.vue'
import EmptyState from '@/components/common/EmptyState.vue'
const { t, l, locale } = useContent(); const $q = useQuasar(); const q = ref(useRoute().query.q || ''); const g = ref(''); const other = computed(() => locale.value === 'bg' ? 'en' : 'bg')
const list = computed(() => { const s = q.value.trim().toLowerCase(); return glossary.filter(x => (!g.value || x.group === g.value) && (!s || (x.term.bg + ' ' + x.term.en + ' ' + l(x.def)).toLowerCase().includes(s))).sort((a, b) => l(a.term).localeCompare(l(b.term), locale.value)) })
const copy = (x) => copyToClipboard(`${x.term.bg} / ${x.term.en}`).then(() => $q.notify(t('dict.copied'))).catch(() => $q.notify(t('dict.copyFail')))
</script>
<style scoped>dl { margin: 12px 0 0; } dl > div { display: grid; grid-template-columns: 300px 1fr 42px; gap: 24px; align-items: baseline; padding: 14px 0; border-top: 1px solid var(--line-soft); } dt { font: 480 1.2rem/1.25 var(--serif); } dt em { display: block; font: 400 .92rem var(--sans); color: var(--brass); } dd { margin: 0; } @media (max-width: 700px) { dl > div { grid-template-columns: 1fr 42px; gap: 4px 12px; } dd:not(.cp) { grid-column: 1; } .cp { grid-column: 2; grid-row: 1; } }</style>
