<template><div class="pl" role="progressbar" :aria-valuenow="Math.round(value)" aria-valuemin="0" aria-valuemax="100" :aria-label="label"><i :style="{ width: Math.min(100, value) + '%' }" /></div></template>
<script setup>defineProps({ value: { type: Number, default: 0 }, label: { type: String, default: '' } })</script>
<style scoped>.pl { height: 5px; background: var(--line-soft); } i { display: block; height: 100%; background: var(--brass); transition: width .6s var(--ease); }</style>
