<template>
  <figure class="pic">
    <img v-bind="pic(src, '(max-width: 860px) 92vw, 560px')" :alt="alt" :style="{ aspectRatio: ratio }">
    <figcaption v-if="caption !== false" class="caption">{{ caption || t(src.includes('micro-') || src.includes('pattern-') ? 'common.schematic' : 'common.render') }}</figcaption>
  </figure>
</template>
<script setup>
import { useI18n } from 'vue-i18n'
import { pic } from '@/utils/images'
defineProps({ src: { type: String, required: true }, alt: { type: String, default: '' }, caption: { type: [String, Boolean], default: '' }, ratio: { type: String, default: '16 / 10' } })
const { t } = useI18n()
</script>
<style scoped>.pic { margin: 0; } img { width: 100%; object-fit: cover; background: var(--sunk); }</style>
