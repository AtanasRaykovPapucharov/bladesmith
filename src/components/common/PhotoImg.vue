<template><img v-if="url" :src="url" :alt="alt"><div v-else class="ph"><q-icon :name="icons.camera" size="34px" /><span>{{ t('col.noPhoto') }}</span></div></template>
<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePhoto } from '@/utils/photos'
import { image } from '@/utils/images'
import { icons } from '@/icons'
const p = defineProps({ id: { type: String, default: '' }, art: { type: String, default: '' }, alt: { type: String, default: '' } })
const { t } = useI18n(); const photo = usePhoto(() => p.id)
const url = computed(() => photo.value || (p.id ? '' : image(p.art)))
</script>
<style scoped>.ph { width: 100%; height: 100%; min-height: 120px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: var(--mute); background: var(--sunk); font-size: .88rem; }</style>
