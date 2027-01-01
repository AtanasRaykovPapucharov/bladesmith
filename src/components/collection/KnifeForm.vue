<template>
  <q-dialog v-model="open" persistent :maximized="$q.screen.lt.sm" @show="reset">
    <q-card class="kf"><q-form ref="form" greedy @submit="submit"><header class="rowx between"><h2>{{ edit ? t('col.editT') : t('col.addT') }}</h2><button type="button" class="iconbtn" :aria-label="t('common.close')" @click="open = false"><q-icon :name="icons.close" /></button></header>
      <div class="bd"><h3>{{ t('col.photos') }}</h3><PhotoPicker v-model="d.photos" />
        <h3>{{ t('col.identity') }}</h3><div class="g"><q-input v-model="d.name" v-bind="io" :label="t('col.name') + ' *'" :rules="[req]" class="w2" /><q-input v-model="d.model" v-bind="io" :label="t('col.model')" /><q-input v-model="d.maker" v-bind="io" :label="t('col.maker') + ' *'" :rules="[req]" /><FilterSelect v-model="d.country" :label="t('col.country')" :options="countries" all-label="—" /><FilterSelect v-model="d.category" :label="t('col.category')" :options="cats" all-label="—" /><q-input v-model.number="d.year" v-bind="io" type="number" :label="t('col.year')" :rules="[yr]" /></div>
        <h3>{{ t('col.specs') }}</h3><div class="g"><q-input v-model="d.steel" v-bind="io" :label="t('col.steel')" list="steels" /><datalist id="steels"><option v-for="s in steels" :key="s.id" :value="s.name" /></datalist><q-input v-model="d.handle" v-bind="io" :label="t('col.handle')" list="handles" /><datalist id="handles"><option v-for="m in materials" :key="m.id" :value="l(m.name)" /></datalist><FilterSelect v-model="d.construction" :label="t('col.construction')" :options="cons" all-label="—" /><FilterSelect v-model="d.finish" :label="t('col.finish')" :options="fins" all-label="—" /><q-input v-for="n in nums" :key="n.k" v-model.number="d[n.k]" v-bind="io" type="number" step="any" :label="t('col.' + n.k)" :suffix="t('common.' + n.u)" :rules="n.k === 'overallLength' ? [pos, ovr] : [pos]" /></div>
        <h3>{{ t('col.money') }}</h3><div class="g"><q-input v-for="k in ['price', 'value']" :key="k" v-model.number="d[k]" v-bind="io" type="number" step="any" :label="t('col.' + k)" suffix="EUR" :rules="[pos]" /><q-input v-model="d.acquired" v-bind="io" type="date" stack-label :label="t('col.acquired')" :rules="[past]" /><label class="fv"><input v-model="d.favourite" type="checkbox"> {{ t('col.fav') }}</label></div>
        <q-input v-model="d.notes" v-bind="io" type="textarea" autogrow :label="t('col.notes')" /></div>
      <footer class="rowx"><button type="submit" class="btn solid">{{ t('common.save') }}</button><button type="button" class="btn" @click="open = false">{{ t('common.cancel') }}</button></footer></q-form></q-card>
  </q-dialog>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { icons } from '@/icons'
import { todayIso } from '@/utils/day'
import { removePhotos } from '@/utils/photos'
import { useContent } from '@/composables/useContent'
import { useCollectionStore } from '@/stores/collection'
import { categories, vocab } from '@/data/knives'
import { steels } from '@/data/steels'
import { materials } from '@/data/materials'
import { countryCodes, countryName } from '@/data/countries'
import FilterSelect from '@/components/common/FilterSelect.vue'
import PhotoPicker from '@/components/common/PhotoPicker.vue'
const open = defineModel({ type: Boolean }); const p = defineProps({ edit: { type: Object, default: null }, preset: { type: Object, default: null } }); const emit = defineEmits(['saved'])
const $q = useQuasar(); const { t, l, locale } = useContent(); const store = useCollectionStore(); const form = ref(null); const io = { outlined: true, dense: true, hideBottomSpace: true, lazyRules: true }
const blank = () => ({ name: '', model: '', maker: '', country: 'BG', year: null, category: '', steel: '', handle: '', bladeLength: null, overallLength: null, thickness: null, weight: null, construction: '', finish: '', price: null, value: null, acquired: '', notes: '', favourite: false, photos: [], currency: 'EUR', art: '' })
const d = ref(blank()); let before = []
// Bilingual sample texts become plain text in the current language once they are edited.
function reset () { const src = { ...blank(), ...(p.preset || {}), ...(p.edit || {}) }; for (const k in src) if (src[k] && typeof src[k] === 'object' && 'bg' in src[k]) src[k] = l(src[k]); src.photos = [...src.photos]; before = [...src.photos]; d.value = src; form.value?.resetValidation() }
const nums = [{ k: 'bladeLength', u: 'mm' }, { k: 'overallLength', u: 'mm' }, { k: 'thickness', u: 'mm' }, { k: 'weight', u: 'g' }]; const empty = (v) => v === null || v === '' || v === undefined
const req = (v) => !!String(v ?? '').trim() || t('val.required'); const pos = (v) => empty(v) || v >= 0 || t('val.positive'); const ovr = (v) => empty(v) || empty(d.value.bladeLength) || v >= d.value.bladeLength || t('val.overall'); const yr = (v) => empty(v) || (v >= 1 && v <= new Date().getFullYear()) || t('val.year', { y: new Date().getFullYear() }); const past = (v) => !v || v <= todayIso() || t('val.date')
const countries = computed(() => countryCodes.map(value => ({ value, label: countryName(value, locale.value) })).sort((a, b) => a.label.localeCompare(b.label, locale.value))); const cats = computed(() => categories.map(c => ({ value: c.id, label: l(c.name) }))); const cons = computed(() => Object.entries(vocab.construction).map(([value, v]) => ({ value, label: l(v) }))); const fins = computed(() => ['satin', 'mirror', 'kurouchi', 'damascus', 'stonewash', 'patina', 'other'].map(value => ({ value, label: t('col.finishes.' + value) })))
function submit () { const clean = { ...d.value, name: d.value.name.trim() }; for (const k of ['year', 'price', 'value', 'bladeLength', 'overallLength', 'thickness', 'weight']) if (empty(clean[k])) clean[k] = null; removePhotos(before.filter(id => !clean.photos.includes(id))); const id = store.save(clean); open.value = false; $q.notify(t('col.saved')); emit('saved', id) }
</script>
<style scoped>.kf { width: 820px; max-width: 96vw; max-height: 94vh; overflow: auto; } header { position: sticky; top: 0; z-index: 2; background: var(--surface); padding: 16px 24px; border-bottom: 1px solid var(--line); } .bd { padding: 8px 24px 24px; } h3 { margin: 24px 0 12px; } .g { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr)); gap: 14px; align-items: end; margin-bottom: 14px; } .w2 { grid-column: span 2; } .g :deep(.q-field__control) { height: 44px; } .fv { display: flex; align-items: center; gap: 10px; min-height: 44px; } .fv input { width: 20px; height: 20px; accent-color: var(--brass); } footer { position: sticky; bottom: 0; background: var(--surface); border-top: 1px solid var(--line); padding: 14px 24px; } @media (max-width: 560px) { .w2 { grid-column: auto; } .kf { max-height: 100vh; } }</style>
