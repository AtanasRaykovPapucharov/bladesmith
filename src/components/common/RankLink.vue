<template>
  <router-link to="/profile" class="rank">{{ l(ach.rank.name) }}<i :style="{ width: ach.rank.progress * 100 + '%' }" /></router-link>
</template>
<script setup>
import { useContent } from '@/composables/useContent'
import { useAchievementStore } from '@/stores/achievement'
const { l } = useContent(); const ach = useAchievementStore()
</script>
<style scoped>
.rank { position: relative; display: inline-block; margin-left: 6px; padding: 9px 2px; color: var(--mute); text-decoration: none; font-size: .9rem; white-space: nowrap; } .rank::before { content: ''; position: absolute; inset: auto 0 3px; height: 1px; background: var(--line); } .rank i { position: absolute; left: 0; bottom: 2px; height: 3px; background: var(--brass); } .rank:hover { color: var(--ink); }
</style>
