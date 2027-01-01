<template>
  <q-layout view="hHh lpr fff"><q-page-container>
    <ErrorCatcher><router-view v-slot="{ Component, route }"><transition name="page" mode="out-in"><component :is="Component" :key="route.params.id || route.name" /></transition></router-view></ErrorCatcher>
  </q-page-container></q-layout>
</template>

<script setup>
import ErrorCatcher from '@/components/common/ErrorCatcher.vue'
</script>
