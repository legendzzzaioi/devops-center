<script setup lang="ts">
import AppCard from './AppCard.vue'
import type { AppEntry } from '../types/app'

defineProps<{
  title: string
  apps: AppEntry[]
}>()

const emit = defineEmits<{
  open: [app: AppEntry]
}>()
</script>

<template>
  <section class="space-y-2.5">
    <div class="flex items-center gap-2">
      <h2 class="text-[13px] font-semibold text-slate-600 dark:text-slate-300">{{ title }}</h2>
      <span class="h-px flex-1 bg-slate-200/50 dark:bg-slate-800/50" />
      <span class="text-[10px] font-medium text-slate-400 dark:text-slate-500">{{ apps.length }}</span>
    </div>

    <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
      <AppCard
        v-for="app in apps"
        :key="`${app.category}-${app.name}`"
        :app="app"
        @open="emit('open', $event)"
      />
    </div>
  </section>
</template>