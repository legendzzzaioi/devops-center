<script setup lang="ts">
import {
  computed,
  onMounted,
  ref
} from 'vue'

import { Icon } from '@iconify/vue'

import CategorySection from '../components/CategorySection.vue'
import InfoDialog from '../components/InfoDialog.vue'
import ThemeToggle from '../components/ThemeToggle.vue'

import appsConfig from '../config/apps.json'

import type { AppEntry } from '../types/app'


const apps = appsConfig as AppEntry[]
const query = ref('')
const activeDialog = ref<AppEntry | null>(null)
const recentNames = ref<string[]>([])


const RECENT_STORAGE_KEY = 'devops-center:recent'
const MAX_RECENT = 6


const categoryOrder = [
  'DevOps',
  '项目管理',
  '监控',
  '基础设施',
  'Kubernetes & Cloud',
  'Identity'
]

const categoryLabels: Record<string, string> = {
  DevOps: 'DevOps',
  项目管理: '项目管理',
  监控: '监控',
  基础设施: '基础设施',
  'Kubernetes & Cloud': 'Kubernetes & Cloud',
  Identity: 'Identity'
}


const normalizedQuery = computed(() =>
  query.value.trim().toLowerCase()
)

const filteredApps = computed(() => {
  const keyword = normalizedQuery.value
  if (!keyword) return apps
  return apps.filter(app =>
    `${app.name} ${app.desc}`
      .toLowerCase()
      .includes(keyword)
  )
})

const groupedSections = computed(() => {
  const categorySet = new Set(filteredApps.value.map(app => app.category))
  const orderedCategories = [
    ...categoryOrder.filter(c => categorySet.has(c)),
    ...Array.from(categorySet).filter(c => !categoryOrder.includes(c))
  ]
  return orderedCategories.map(category => ({
    category,
    title: categoryLabels[category] ?? category,
    apps: filteredApps.value.filter(app => app.category === category)
  }))
})

const recentApps = computed(() => {
  return recentNames.value
    .map(name => apps.find(app => app.name === name))
    .filter((app): app is AppEntry => Boolean(app))
})

const linkCount = computed(() =>
  apps.filter(app => app.type === 'link').length
)

const dialogCount = computed(() =>
  apps.filter(app => app.type === 'dialog').length
)


function loadRecent() {
  try {
    const stored = localStorage.getItem(RECENT_STORAGE_KEY)
    recentNames.value = stored ? JSON.parse(stored) : []
  } catch {
    recentNames.value = []
  }
}

function saveRecent(app: AppEntry) {
  const next = [
    app.name,
    ...recentNames.value.filter(name => name !== app.name)
  ].slice(0, MAX_RECENT)
  recentNames.value = next
  localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next))
}

function openApp(app: AppEntry) {
  saveRecent(app)
  if (app.type === 'link' && app.url) {
    const popup = window.open(app.url, '_blank', 'noopener,noreferrer')
    if (popup) popup.opener = null
    return
  }
  activeDialog.value = app
}


onMounted(loadRecent)
</script>


<template>
  <main class="min-h-screen bg-[#f6f7f9] dark:bg-[#0d1117]">
    <div class="dashboard-bg pointer-events-none fixed inset-0" />

    <div class="relative mx-auto w-full max-w-[1600px] px-4 py-4 lg:px-8 lg:py-6">
      <!-- ==========================================
           HEADER - 紧凑
           ========================================== -->
      <header class="flex flex-wrap items-center gap-4 pb-4 border-b border-slate-200/50 dark:border-slate-800/50">
        <!-- 左：标题 -->
        <div class="flex items-center gap-3">
          <div class="flex size-9 items-center justify-center rounded-lg bg-slate-800 text-white dark:bg-slate-700">
            <img src="/favicon.svg" alt="DevOps Center" class="size-5" />
          </div>
          <div>
            <h1 class="text-xl font-bold text-slate-800 dark:text-slate-100 leading-none">
              DevOps Center
            </h1>
            <p class="text-[11px] text-slate-400 dark:text-slate-500">Infrastructure Portal</p>
          </div>
        </div>

        <!-- 右：统计 + 主题 -->
        <div class="flex items-center gap-2 ml-auto">
          <div class="flex items-center gap-1.5 text-[12px]">
            <span class="text-slate-400 dark:text-slate-500">服务</span>
            <span class="font-semibold text-slate-700 dark:text-slate-200">{{ apps.length }}</span>
            <span class="text-slate-300 dark:text-slate-600">·</span>
            <span class="text-emerald-600 dark:text-emerald-400 font-semibold">{{ linkCount }}</span>
            <span class="text-slate-400 dark:text-slate-500 text-[10px]">链接</span>
            <span class="text-slate-300 dark:text-slate-600">·</span>
            <span class="text-amber-600 dark:text-amber-400 font-semibold">{{ dialogCount }}</span>
            <span class="text-slate-400 dark:text-slate-500 text-[10px]">详情</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <!-- ==========================================
           SEARCH - 紧凑
           ========================================== -->
      <section class="sticky top-0 z-20 py-3 bg-[#f6f7f9]/80 backdrop-blur-sm dark:bg-[#0d1117]/80">
        <div class="relative">
          <Icon
            icon="lucide:search"
            class="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
          />
          <input
            v-model="query"
            type="search"
            placeholder="搜索应用..."
            autocomplete="off"
            class="
              h-10 w-full rounded-lg border border-slate-200/60 bg-white pl-9 pr-3.5
              text-[14px] text-slate-700 outline-none placeholder:text-slate-400
              transition-all focus:border-slate-300 focus:ring-2 focus:ring-slate-200/60
              dark:border-slate-700/60 dark:bg-slate-800/90 dark:text-slate-200
              dark:placeholder:text-slate-500 dark:focus:border-slate-600 dark:focus:ring-slate-700/60
            "
          />
        </div>
      </section>

      <!-- ==========================================
           BODY
           ========================================== -->
      <div class="space-y-6 py-3">
        <!-- 最近访问 -->
        <section v-if="recentApps.length" class="space-y-2.5">
          <div class="flex items-center gap-2">
            <Icon icon="lucide:clock" class="size-3.5 text-slate-400 dark:text-slate-500" />
            <h2 class="text-[12px] font-medium text-slate-500 dark:text-slate-400">最近访问</h2>
          </div>

          <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            <button
              v-for="app in recentApps"
              :key="app.name"
              type="button"
              class="
                flex items-center gap-2.5 rounded-lg bg-white/80 p-2.5 text-left
                shadow-[0_1px_2px_rgba(15,23,42,.04)] transition-all
                hover:shadow-[0_4px_12px_rgba(15,23,42,.06)] hover:-translate-y-0.5
                dark:bg-slate-800/60 dark:shadow-[0_1px_2px_rgba(0,0,0,.3)]
                dark:hover:shadow-[0_4px_12px_rgba(0,0,0,.4)]
              "
              @click="openApp(app)"
            >
              <span class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-slate-100/80 text-slate-500 dark:bg-slate-700/60 dark:text-slate-400">
                <Icon :icon="app.icon" class="size-3.5" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block truncate text-[13px] font-medium text-slate-700 dark:text-slate-200">{{ app.name }}</span>
              </span>
            </button>
          </div>
        </section>

        <!-- 分类列表 -->
        <CategorySection
          v-for="section in groupedSections"
          :key="section.category"
          :title="section.title"
          :apps="section.apps"
          @open="openApp"
        />

        <!-- 空状态 -->
        <section
          v-if="!groupedSections.length"
          class="flex min-h-[160px] flex-col items-center justify-center rounded-xl bg-white/80 dark:bg-slate-800/60"
        >
          <Icon icon="lucide:search-x" class="size-8 text-slate-300 dark:text-slate-600" />
          <p class="mt-2 text-[14px] text-slate-500 dark:text-slate-400">未找到匹配应用</p>
        </section>
      </div>
    </div>

    <InfoDialog :app="activeDialog" @close="activeDialog = null" />
  </main>
</template>