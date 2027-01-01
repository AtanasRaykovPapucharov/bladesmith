<template>
  <q-page class="wrap page-pad">
    <PageHead :title="t('mat.title')" :lede="t('mat.lede')"><template #actions><router-link to="/steel-lab">{{ t('mat.steelLink') }}</router-link></template></PageHead>
    <div class="rowx between q-mb-lg" style="align-items: flex-end"><div class="chips"><button class="chip" :aria-pressed="!g" @click="g = ''">{{ t('common.all') }}</button><button v-for="(n, id) in materialGroups" :key="id" class="chip" :aria-pressed="g === id" @click="g = id">{{ l(n) }}</button></div><FilterSelect v-model="need" :label="t('mat.need')" all-label="—" :options="needs" style="max-width: 260px" /></div>
    <div class="grid g3"><button v-for="m in list" :key="m.id" class="plain tile" @click="cur = m"><div class="shot"><img :src="image(m.img)" :alt="l(m.name)" loading="lazy"></div><h3>{{ l(m.name) }}</h3><Meter v-if="need" :label="t('mat.' + need)" :value="m[need]" /><p>{{ l(m.text) }}</p></button></div>
    <q-dialog :model-value="!!cur" @update:model-value="cur = null"><q-card v-if="cur" class="mdl"><img :src="image(cur.img)" :alt="l(cur.name)"><div class="in"><div class="rowx between"><h2>{{ l(cur.name) }}</h2><button class="iconbtn" :aria-label="t('common.close')" @click="cur = null"><q-icon :name="icons.close" /></button></div><p>{{ l(cur.text) }}</p><p class="mute">{{ t('mat.density') }}: {{ cur.density }} g/cm³</p><Meter v-for="k in keys" :key="k" :label="t('mat.' + k)" :value="cur[k]" /><div class="tp"><KindTag kind="craft" /><p>{{ l(cur.tip) }}</p></div><h4 v-if="used.length">{{ t('geo.examples') }}</h4><div class="chips"><router-link v-for="k in used" :key="k.id" class="chip" style="text-decoration: none" :to="'/catalogue/' + k.id">{{ l(k.name) }}</router-link></div></div></q-card></q-dialog>
  </q-page>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { icons } from '@/icons'
import { image } from '@/utils/images'
import { useContent } from '@/composables/useContent'
import { materials, materialGroups } from '@/data/materials'
import { knives } from '@/data/knives'
import PageHead from '@/components/common/PageHead.vue'
import FilterSelect from '@/components/common/FilterSelect.vue'
import Meter from '@/components/common/Meter.vue'
import KindTag from '@/components/common/KindTag.vue'
const { t, l } = useContent(); const g = ref(''); const need = ref(''); const keys = ['water', 'stable', 'warm', 'work']; const cur = ref(materials.find(m => m.id === useRoute().query.m) || null)
const needs = computed(() => keys.map(k => ({ value: k, label: t('mat.' + k) })))
const list = computed(() => { const r = materials.filter(m => !g.value || m.group === g.value); return need.value ? r.sort((a, b) => b[need.value] - a[need.value]) : r })
const used = computed(() => { const s = cur.value.name.en.toLowerCase().split(' ').pop(); return knives.filter(k => k.handleText.en.toLowerCase().includes(s === 'fibre' ? 'carbon' : s)).slice(0, 4) })
</script>
<style scoped>.mdl { width: 620px; max-width: 94vw; } .mdl > img { width: 100%; aspect-ratio: 16/8; object-fit: cover; } .in { padding: 22px 24px 28px; } .in p { margin-top: 10px; } .tp { margin: 18px 0; border-top: 1px solid var(--line); padding-top: 14px; } h4 { margin-bottom: 8px; }</style>
