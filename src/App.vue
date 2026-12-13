<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useSettingsStore } from './stores/settingsStore.js'
import { Analytics } from '@vercel/analytics/vue'

const settings = useSettingsStore()
const { t } = useI18n()
const route = useRoute()
const scrollProgress = ref(0)
const scrollCircumference = 2 * Math.PI * 20
const scrollOffset = () => scrollCircumference * (1 - scrollProgress.value / 100)

function updateScrollProgress() {
  const documentElement = document.documentElement
  const scrollableDistance = documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = scrollableDistance > 0
    ? Math.min(100, Math.max(0, (window.scrollY / scrollableDistance) * 100))
    : 0
}

function scrollToTop() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
}

const routeMetadata = {
  home: {
    en: ['obk Topology | Network Topology Designer', 'Design, arrange, and share network topology diagrams in your browser with obk Topology.'],
  },
  editor: {
    en: ['Network Topology Editor | obk Topology', 'Create and edit network topology diagrams with a bilingual drag-and-drop canvas and ready-made templates.'],
  },
  contact: {
    en: ['Contact | obk Topology', 'Contact the creator of obk Topology for questions, feedback, or support.'],
  },
  privacy: {
    en: ['Privacy Policy | obk Topology', 'Read the obk Topology privacy policy and learn how this browser-based app handles your data.'],
  },
  'not-found': {
    en: ['Page Not Found | obk Topology', 'The requested page could not be found on obk Topology.'],
  },
}

watch(
  () => [route.name, settings.locale],
  ([routeName, locale]) => {
    const metadata = routeMetadata[routeName] || routeMetadata['not-found']
    const [title, description] = metadata[locale] || metadata.en
    const canonicalUrl = route.name === 'not-found'
      ? 'https://topology.obkworks.tr/'
      : `https://topology.obkworks.tr${route.path}`

    document.title = title
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr'

    const updateMeta = (selector, content) => {
      const element = document.head.querySelector(selector)
      if (element) element.setAttribute('content', content)
    }

    updateMeta('meta[name="description"]', description)
    updateMeta('meta[property="og:title"]', title)
    updateMeta('meta[property="og:description"]', description)
    updateMeta('meta[property="og:url"]', canonicalUrl)
    updateMeta('meta[property="og:locale"]', locale === 'fa' ? 'fa_IR' : 'en_US')
    updateMeta('meta[name="twitter:title"]', title)
    updateMeta('meta[name="twitter:description"]', description)
    updateMeta('meta[name="robots"]', route.name === 'not-found' ? 'noindex, follow' : 'index, follow')
    document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl)
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => {
      link.setAttribute('href', canonicalUrl)
    })
  },
  { immediate: true },
)

watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    updateScrollProgress()
  },
)

onMounted(() => {
  settings.applyPreferences()
  updateScrollProgress()
  window.addEventListener('scroll', updateScrollProgress, { passive: true })
  window.addEventListener('resize', updateScrollProgress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollProgress)
  window.removeEventListener('resize', updateScrollProgress)
})
</script>

<template>
  <Analytics />
  <div class="flex min-h-screen flex-col bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
    <header v-if="route.path !== '/editor'" class="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/90">
      <nav class="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 px-5 py-4 sm:px-8 md:grid-cols-[1fr_auto_1fr] md:gap-4" :aria-label="t('navigation.main')">
        <RouterLink class="flex w-fit shrink-0 justify-self-start items-center gap-3 font-semibold tracking-tight" dir="ltr" to="/">
          <img alt="" class="size-10 shrink-0 rounded-full object-contain" src="/obk-logo.png" />
          <span aria-hidden="true" class="h-6 border-l border-slate-400 dark:border-slate-600"></span>
          <span>Topology</span>
        </RouterLink>
        <div class="col-span-2 row-start-2 flex items-center justify-center gap-1 text-sm sm:gap-2 md:col-span-1 md:col-start-2 md:row-start-1">
          <RouterLink class="rounded-lg px-2 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 sm:px-3" to="/editor">
            {{ t('navigation.editor') }}
          </RouterLink>
          <RouterLink class="rounded-lg px-2 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 sm:px-3" to="/privacy">
            {{ t('navigation.privacy') }}
          </RouterLink>
          <RouterLink class="rounded-lg px-2 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 sm:px-3" to="/contact">
            {{ t('navigation.contact') }}
          </RouterLink>
        </div>
        <div class="col-start-2 row-start-1 flex shrink-0 items-center justify-self-end gap-2 sm:gap-3 md:col-start-3">
          <button
            type="button"
            class="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            :aria-label="t('theme.switchTo', { theme: t('theme.' + (settings.theme === 'dark' ? 'light' : 'dark')) })"
            :title="t('theme.switchTo', { theme: t('theme.' + (settings.theme === 'dark' ? 'light' : 'dark')) })"
            @click="settings.toggleTheme"
          >
            <svg v-if="settings.theme === 'dark'" aria-hidden="true" class="size-4" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" />
            </svg>
            <svg v-else aria-hidden="true" class="size-4" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
            </svg>
          </button>
          <button
            type="button"
            class="h-10 min-w-12 shrink-0 rounded-lg border border-slate-200 px-3 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            :aria-label="t('language.switchTo', { language: t('language.' + (settings.locale === 'fa' ? 'en' : 'fa')) })"
            @click="settings.toggleLocale"
          >
            {{ settings.locale === 'fa' ? 'EN' : 'FA' }}
          </button>
        </div>
      </nav>
    </header>
    <main class="flex flex-1 flex-col">
      <RouterView />
    </main>
    <button
      v-if="route.path !== '/editor' && scrollProgress > 0"
      class="fixed bottom-6 end-6 z-40 grid size-14 place-items-center rounded-full bg-slate-900 text-sky-400 shadow-lg shadow-slate-950/25 transition hover:-translate-y-0.5 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 dark:bg-slate-800 dark:shadow-black/40 dark:focus-visible:ring-offset-slate-950"
      type="button"
      :aria-label="t('scroll.backToTop')"
      :title="t('scroll.backToTop')"
      @click="scrollToTop"
    >
      <svg aria-hidden="true" class="absolute inset-0 size-full -rotate-90" fill="none" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="20" class="stroke-slate-500/60 dark:stroke-slate-500/70" stroke-width="2" />
        <circle
          cx="24"
          cy="24"
          r="20"
          class="stroke-sky-400 transition-[stroke-dashoffset] duration-150"
          stroke-linecap="round"
          stroke-width="2.5"
          :stroke-dasharray="scrollCircumference"
          :stroke-dashoffset="scrollOffset()"
        />
      </svg>
      <svg aria-hidden="true" class="size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="m6 14 6-6 6 6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" />
      </svg>
    </button>
  </div>
</template>
