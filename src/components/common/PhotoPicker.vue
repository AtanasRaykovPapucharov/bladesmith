<template>
  <div>
    <div class="ps">
      <div v-for="(id, i) in modelValue" :key="id" class="p"><PhotoImg :id="id" :alt="t('col.photos') + ' ' + (i + 1)" />
        <div class="acts"><button v-if="i" type="button" @click="cover(i)">{{ t('col.makeCover') }}</button><span v-else>{{ t('col.cover') }}</span><button type="button" :aria-label="t('col.removePhoto')" @click="drop(i)"><q-icon :name="icons.close" size="16px" /></button></div>
      </div>
      <label class="add"><input type="file" accept="image/*" multiple @change="pick"><q-icon :name="busy ? icons.refresh : icons.camera" size="26px" /><span>{{ busy ? t('common.loading') : t('col.addPhotos') }}</span></label>
    </div>
    <p class="caption">{{ t('col.photoHint') }}</p>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { icons } from '@/icons'
import { fileToDataUrl, putPhoto } from '@/utils/photos'
import PhotoImg from './PhotoImg.vue'
// Photos removed here are only unlinked; the owner deletes unused ones after saving.
const p = defineProps({ modelValue: { type: Array, default: () => [] } }); const emit = defineEmits(['update:modelValue'])
const $q = useQuasar(); const { t } = useI18n(); const busy = ref(false)
async function pick (e) {
  const files = [...e.target.files]; e.target.value = ''; busy.value = true
  const ids = [...p.modelValue]
  for (const f of files) { try { ids.push(await putPhoto(await fileToDataUrl(f))) } catch { $q.notify({ message: t('col.photoBad'), caption: f.name }) } }
  busy.value = false; emit('update:modelValue', ids)
}
const drop = (i) => emit('update:modelValue', p.modelValue.filter((_, n) => n !== i))
const cover = (i) => { const a = [...p.modelValue]; a.unshift(...a.splice(i, 1)); emit('update:modelValue', a) }
</script>
<style scoped>
.ps { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; } .p { position: relative; aspect-ratio: 4/3; overflow: hidden; background: var(--sunk); } .p :deep(img) { width: 100%; height: 100%; object-fit: cover; }
.acts { position: absolute; inset: auto 0 0; display: flex; justify-content: space-between; align-items: center; background: rgba(10,8,6,.78); color: #efe6d6; font-size: .8rem; padding-left: 8px; } .acts button { background: none; border: 0; color: inherit; font: inherit; cursor: pointer; padding: 7px 8px 7px 0; }
.add { aspect-ratio: 4/3; display: flex; flex-direction: column; gap: 8px; align-items: center; justify-content: center; border: 1px dashed var(--brass-deep); color: var(--mute); cursor: pointer; font-size: .9rem; text-align: center; } .add:hover, .add:focus-within { color: var(--brass); border-color: var(--brass); } input { position: absolute; opacity: 0; width: 1px; height: 1px; }
</style>
