<script setup>
import { onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useSettingsStore } from './stores/settingsStore.js'
import { Analytics } from '@vercel/analytics/vue'

const settings = useSettingsStore()
const { t } = useI18n()
const route = useRoute()

const routeMetadata = {
  home: {
    en: ['OBK Topology | Network Topology Designer', 'Design, arrange, and share network topology diagrams in your browser with OBK Topology.'],
    fa: ['اوبی‌کی توپولوژی | طراحی توپولوژی شبکه', 'با اوبی‌کی توپولوژی، نمودارهای توپولوژی شبکه را در مرورگر طراحی، مرتب و به‌اشتراک بگذارید.'],
  },
  editor: {
    en: ['Network Topology Editor | OBK Topology', 'Create and edit network topology diagrams with a bilingual drag-and-drop canvas and ready-made templates.'],
    fa: ['ویرایشگر توپولوژی شبکه | اوبی‌کی توپولوژی', 'با بوم دو‌زبانه و الگوهای آماده، نمودارهای توپولوژی شبکه را بسازید و ویرایش کنید.'],
  },
  contact: {
    en: ['Contact | OBK Topology', 'Contact the creator of OBK Topology for questions, feedback, or support.'],
    fa: ['تماس با ما | اوبی‌کی توپولوژی', 'برای پرسش، بازخورد یا پشتیبانی با سازندهٔ اوبی‌کی توپولوژی در ارتباط باشید.'],
  },
  privacy: {
    en: ['Privacy Policy | OBK Topology', 'Read the OBK Topology privacy policy and learn how this browser-based app handles your data.'],
    fa: ['حریم خصوصی | اوبی‌کی توپولوژی', 'سیاست حریم خصوصی اوبی‌کی توپولوژی و نحوهٔ مدیریت داده‌ها در این برنامهٔ مرورگرمحور را بخوانید.'],
  },
  'not-found': {
    en: ['Page Not Found | OBK Topology', 'The requested page could not be found on OBK Topology.'],
    fa: ['صفحه پیدا نشد | اوبی‌کی توپولوژی', 'صفحهٔ درخواستی در اوبی‌کی توپولوژی پیدا نشد.'],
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

onMounted(() => {
  settings.applyPreferences()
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
  </div>
</template>
