<template>
  <router-link :to="'/catalogue/' + knife.id" class="tile">
    <div class="shot"><img :src="image(knife.img)" :alt="l(knife.name)" loading="lazy" decoding="async"></div>
    <h3>{{ l(knife.name) }}</h3>
    <p>{{ l(knife.origin) }}</p>
    <p v-if="status" class="st">{{ l(vocab.status[knife.status]) }}</p>
    <slot />
  </router-link>
</template>
<script setup>
import { image } from '@/utils/images'
import { vocab } from '@/data/knives/vocab'
import { useContent } from '@/composables/useContent'
defineProps({ knife: { type: Object, required: true }, status: Boolean })
const { l } = useContent()
</script>
<style scoped>.st { color: var(--brass) !important; font-size: .86rem !important; margin-top: 2px !important; }</style>
