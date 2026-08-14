<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import type { AppEntry } from '../types/app'

const props = defineProps<{
  app: AppEntry
}>()

const emit = defineEmits<{
  open: [app: AppEntry]
}>()

const actionIcon = computed(() =>
  props.app.type === 'dialog' ? 'lucide:info' : 'lucide:external-link'
)

const tagColorMap: Record<string, string> = {
  'SSO': 'bg-blue-500/10 text-blue-600 dark:bg-blue-400/20 dark:text-blue-400',
  'LDAP': 'bg-purple-500/10 text-purple-600 dark:bg-purple-400/20 dark:text-purple-400',
  'Password': 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/20 dark:text-emerald-400',
  'None': 'bg-pink-500/10 text-pink-600 dark:bg-pink-400/20 dark:text-pink-400',
}
</script>

<template>
  <button
    type="button"
    class="
      group flex h-full min-h-[108px] w-full flex-col rounded-xl
      bg-white/90 p-4 text-left shadow-[0_1px_2px_rgba(15,23,42,.04)]
      transition-all duration-200 hover:-translate-y-0.5
      hover:shadow-[0_8px_24px_rgba(15,23,42,.08)] hover:bg-white
      focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-200
      dark:bg-slate-800/70 dark:shadow-[0_1px_2px_rgba(0,0,0,.3)]
      dark:hover:bg-slate-800 dark:hover:shadow-[0_8px_24px_rgba(0,0,0,.4)]
      dark:focus-visible:ring-slate-700
    "
    @click="emit('open', app)"
  >
    <!-- 顶部：图标 + 标签 -->
    <div class="flex items-start justify-between gap-2">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100/80 text-slate-400 transition group-hover:bg-slate-200/80 group-hover:text-slate-600 dark:bg-slate-700/60 dark:text-slate-500 dark:group-hover:bg-slate-600/80 dark:group-hover:text-slate-300">
        <Icon :icon="app.icon" class="size-4.5" />
      </span>
      
      <!-- 右上角 -->
      <div class="flex flex-wrap justify-end gap-1">
        <!-- 标签组 -->
        <span
          v-for="tag in app.tags"
          :key="tag"
          class="inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-medium leading-none"
          :class="tagColorMap[tag] || 'bg-gray-500/10 text-gray-600 dark:bg-gray-400/10 dark:text-gray-400'"
        >
          {{ tag }}
        </span>
        <!-- 分类 + 操作标识 -->
        <span class="inline-flex items-center gap-1 rounded-full bg-slate-100/60 px-2 py-0.5 text-[9px] font-medium text-slate-400 transition group-hover:bg-slate-200/60 group-hover:text-slate-600 dark:bg-slate-700/50 dark:text-slate-500 dark:group-hover:bg-slate-600/50 dark:group-hover:text-slate-300">
          <!-- <span class="truncate max-w-[60px]">{{ app.category }}</span> -->
          <Icon :icon="actionIcon" class="size-2.5 shrink-0" />
        </span>
      </div>
    </div>

    <!-- 内容区 -->
    <div class="mt-2 flex-1">
      <span class="block truncate text-[14px] font-semibold text-slate-800 dark:text-slate-100">
        {{ app.name }}
      </span>
      <span class="mt-0.5 block line-clamp-1 text-[12px] text-slate-500 dark:text-slate-400">
        {{ app.desc }}
      </span>
    </div>
  </button>
</template>