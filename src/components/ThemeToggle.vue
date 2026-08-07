<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'

const isDark = ref(false)

const themeIcon = computed(() => isDark.value ? 'lucide:sun' : 'lucide:moon')

function toggleTheme() {
  isDark.value = !isDark.value
  applyTheme(isDark.value)
}

function applyTheme(dark: boolean) {
  const html = document.documentElement
  const body = document.body
  if (dark) {
    html.classList.add('dark')
    body.classList.add('dark')
  } else {
    html.classList.remove('dark')
    body.classList.remove('dark')
  }
  localStorage.setItem('devops-center:theme', dark ? 'dark' : 'light')
}

function loadTheme() {
  try {
    const stored = localStorage.getItem('devops-center:theme')
    if (stored === 'dark') {
      isDark.value = true
      applyTheme(true)
    } else if (stored === 'light') {
      isDark.value = false
      applyTheme(false)
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      isDark.value = prefersDark
      applyTheme(prefersDark)
    }
  } catch {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    isDark.value = prefersDark
    applyTheme(prefersDark)
  }
}

onMounted(loadTheme)
</script>

<template>
  <button
    type="button"
    class="
      flex size-9 items-center justify-center rounded-lg
      bg-white/80 text-slate-500 transition-all hover:bg-white hover:shadow-sm
      dark:bg-slate-800/60 dark:text-slate-400 dark:hover:bg-slate-800
    "
    @click="toggleTheme"
  >
    <Icon :icon="themeIcon" class="size-4" />
  </button>
</template>