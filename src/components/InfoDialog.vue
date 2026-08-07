<script setup lang="ts">
import { computed, onUnmounted, watch } from 'vue'
import { Icon } from '@iconify/vue'
import type { AppEntry } from '../types/app'

const props = defineProps<{
  app: AppEntry | null
}>()

const emit = defineEmits<{
  close: []
}>()

const title = computed(() => props.app?.dialog?.title ?? props.app?.name ?? '')
const items = computed(() => props.app?.dialog?.items ?? [])

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.app,
  (value) => {
    if (value) {
      window.addEventListener('keydown', onKeydown)
      document.body.style.overflow = 'hidden'
    } else {
      window.removeEventListener('keydown', onKeydown)
      document.body.style.overflow = ''
    }
  }
)

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="dialog-fade">
      <div
        v-if="app"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 px-4 py-6 backdrop-blur-sm dark:bg-slate-950/40"
      >
        <button type="button" class="absolute inset-0 cursor-default" @click="emit('close')" />

        <section
          role="dialog"
          aria-modal="true"
          class="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-slate-800"
          @click.stop
        >
          <header class="flex items-start justify-between gap-4 border-b border-slate-200/50 px-6 py-4 dark:border-slate-700/50">
            <div class="flex items-center gap-3">
              <span class="flex size-10 items-center justify-center rounded-xl bg-slate-100/80 text-slate-500 dark:bg-slate-700/60 dark:text-slate-400">
                <Icon :icon="app.icon" class="size-5" />
              </span>
              <div>
                <p class="text-[10px] font-medium tracking-wide text-slate-400 dark:text-slate-500">{{ app.category }}</p>
                <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100">{{ title }}</h3>
              </div>
            </div>
            <button
              type="button"
              class="flex size-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100/60 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-700/40 dark:hover:text-slate-300"
              @click="emit('close')"
            >
              <Icon icon="lucide:x" class="size-4" />
            </button>
          </header>

          <div class="space-y-4 px-6 py-5">
            <p class="text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">{{ app.desc }}</p>

            <dl class="overflow-hidden rounded-xl bg-slate-50/60 dark:bg-slate-700/30">
              <div
                v-for="item in items"
                :key="item.label"
                class="grid grid-cols-[minmax(120px,160px)_1fr] border-b border-slate-200/40 last:border-0 dark:border-slate-700/40"
              >
                <dt class="px-4 py-3 text-[12px] font-medium text-slate-500 dark:text-slate-400">{{ item.label }}</dt>
                <dd class="px-4 py-3 text-[13px] font-medium text-slate-700 break-words whitespace-pre-wrap dark:text-slate-200">{{ item.value }}</dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>