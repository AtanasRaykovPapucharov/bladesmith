<template>
  <div class="mt" role="img" :aria-label="`${label}: ${value} / ${max}`"><span>{{ label }}</span><span class="dots"><i v-for="n in max" :key="n" :class="{ on: n <= value }" /></span></div>
</template>
<script setup>
defineProps({ label: String, value: { type: Number, default: 0 }, max: { type: Number, default: 5 } })
</script>
<style scoped>.mt { display: flex; justify-content: space-between; gap: 14px; align-items: center; padding: 5px 0; font-size: .92rem; } .dots { display: flex; gap: 4px; } i { width: 16px; height: 7px; background: var(--line); } i.on { background: var(--brass); }</style>
