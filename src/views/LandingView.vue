<script setup>
import { nextTick, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import AppFooter from '../components/ui/AppFooter.vue'

const { t } = useI18n()
const selectedTemplate = ref(null)
const previewDialog = ref(null)
let previousFocus = null

watch(selectedTemplate, async (template) => {
  if (template) {
    previousFocus = document.activeElement
    await nextTick()
    previewDialog.value?.focus()
  } else {
    previousFocus?.focus?.()
    previousFocus = null
  }
})

function closePreview() {
  selectedTemplate.value = null
}

const features = [
  { key: 'design', icon: 'M4 4h7v7H4zM13 13h7v7h-7zM13 4h7v7h-7zM4 13h7v7H4z' },
  { key: 'languages', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18' },
  { key: 'themes', icon: 'M12 3v2m0 14v2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42M3 12h2m14 0h2M5.64 18.36l1.42-1.42m9.88-9.88 1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z' },
  { key: 'autosave', icon: 'M5 4h12l3 3v13H4V4h1Zm2 0v5h9V4m-9 16v-7h10v7' },
  { key: 'export', icon: 'M12 3v12m0 0 5-5m-5 5-5-5M4 17v4h16v-4' },
  { key: 'formats', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
]

const templates = [
  { id: 'homeNetwork', image: 'home-network.webp', titleKey: 'home' },
  { id: 'smallOffice', image: 'small-office.webp', titleKey: 'smallOffice' },
  { id: 'branchVpn', image: 'branch-vpn.webp', titleKey: 'branchVpn' },
  { id: 'campus3Tier', image: 'campus-3-tier.webp', titleKey: 'campus' },
  { id: 'dmzNetwork', image: 'dmz-network.webp', titleKey: 'dmz' },
  { id: 'hybridCloud', image: 'hybrid-cloud.webp', titleKey: 'hybridCloud' },
]
</script>

<template>
  <div class="flex flex-1 flex-col">
    <section class="relative isolate overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div aria-hidden="true" class="absolute inset-0 -z-10 opacity-50 dark:opacity-30">
        <div class="absolute -left-24 -top-32 size-96 rounded-full bg-sky-200 blur-3xl dark:bg-sky-500"></div>
        <div class="absolute -bottom-48 right-0 size-[32rem] rounded-full bg-indigo-200 blur-3xl dark:bg-indigo-600"></div>
        <div class="absolute inset-0 bg-[linear-gradient(rgba(71,85,105,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(71,85,105,.045)_1px,transparent_1px)] bg-[size:48px_48px] dark:bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)]"></div>
      </div>
      <div class="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
        <div class="max-w-2xl">
          <p class="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-800 dark:border-sky-300/20 dark:bg-sky-300/10 dark:text-sky-200">
            <span class="size-2 rounded-full bg-sky-500 dark:bg-sky-400"></span>
            {{ t('landing.eyebrow') }}
          </p>
          <h1 class="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {{ t('landing.title') }}
          </h1>
          <p class="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
            {{ t('landing.description') }}
          </p>
          <RouterLink
            class="mt-9 inline-flex items-center gap-3 rounded-xl bg-sky-600 px-6 py-3.5 font-semibold text-white shadow-xl shadow-sky-950/15 transition hover:-translate-y-0.5 hover:bg-sky-500 dark:bg-sky-500 dark:shadow-sky-950/40 dark:hover:bg-sky-400"
            to="/editor"
          >
            {{ t('landing.cta') }}
            <svg aria-hidden="true" class="size-5 rtl:rotate-180" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
            </svg>
          </RouterLink>
        </div>
        <div class="relative mx-auto w-full max-w-xl">
          <div class="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-sky-400/20 to-indigo-400/20 blur-2xl dark:from-sky-500/30 dark:to-indigo-500/20"></div>
          <div class="relative overflow-hidden rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900/90 dark:shadow-black/40 sm:p-3.5">
            <div class="flex items-center justify-between border-b border-slate-200 px-3 pb-3 dark:border-white/10">
              <div class="flex gap-1.5" aria-hidden="true">
                <span class="size-2.5 rounded-full bg-emerald-400"></span>
                <span class="size-2.5 rounded-full bg-amber-300"></span>
                <span class="size-2.5 rounded-full bg-rose-400"></span>
              </div>
              <span class="text-xs text-slate-500 dark:text-slate-400">{{ t('landing.previewLabel') }}</span>
            </div>
            <div class="relative mt-3 aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/5 dark:bg-slate-950/70">
              <div class="absolute inset-0 bg-[radial-gradient(rgba(71,85,105,.24)_1px,transparent_1px)] bg-[size:22px_22px] dark:bg-[radial-gradient(rgba(148,163,184,.24)_1px,transparent_1px)]"></div>
              <svg aria-hidden="true" class="absolute inset-0 size-full text-sky-600 dark:text-sky-400" fill="none" preserveAspectRatio="none" viewBox="0 0 500 375" xmlns="http://www.w3.org/2000/svg">
                <path d="M250 105v47m0 0L130 221m120-69 120 69m-120-69v146" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" />
              </svg>
              <div class="absolute left-[41.6%] top-[14%] flex h-[14%] w-[18.4%] items-center justify-center gap-1 rounded-xl border-2 border-sky-500 bg-white px-1 text-[9px] font-medium leading-tight text-slate-800 dark:border-sky-400 dark:bg-slate-900 dark:text-slate-100 sm:text-[10px]" dir="auto">
                <span class="size-2 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400"></span>
                <span class="min-w-0">{{ t('landing.previewRouter') }}</span>
              </div>
              <div class="absolute left-[16.4%] top-[59%] flex h-[14%] w-[19.2%] items-center justify-center gap-1 rounded-xl border-2 border-sky-500 bg-white px-1 text-[9px] font-medium leading-tight text-slate-800 dark:border-sky-400 dark:bg-slate-900 dark:text-slate-100 sm:text-[10px]" dir="auto">
                <span class="size-2 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400"></span>
                <span class="min-w-0">{{ t('landing.previewHome') }}</span>
              </div>
              <div class="absolute left-[64.4%] top-[59%] flex h-[14%] w-[19.2%] items-center justify-center gap-1 rounded-xl border-2 border-sky-500 bg-white px-1 text-[9px] font-medium leading-tight text-slate-800 dark:border-sky-400 dark:bg-slate-900 dark:text-slate-100 sm:text-[10px]" dir="auto">
                <span class="size-2 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400"></span>
                <span class="min-w-0">{{ t('landing.previewOffice') }}</span>
              </div>
              <div class="absolute left-[41.6%] top-[79.5%] flex h-[12.5%] w-[18.4%] items-center justify-center gap-1 rounded-xl border-2 border-sky-500 bg-white px-1 text-[9px] font-medium leading-tight text-slate-800 dark:border-sky-400 dark:bg-slate-900 dark:text-slate-100 sm:text-[10px]" dir="auto">
                <span class="size-2 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400"></span>
                <span class="min-w-0">{{ t('landing.previewInternet') }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-sm font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">{{ t('landing.featuresEyebrow') }}</p>
        <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{{ t('landing.featuresTitle') }}</h2>
        <p class="mt-4 leading-7 text-slate-600 dark:text-slate-400">{{ t('landing.featuresDescription') }}</p>
      </div>
      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="feature in features"
          :key="feature.key"
          class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-950/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-800"
        >
          <span class="grid size-12 place-items-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300">
            <svg aria-hidden="true" class="size-6" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path :d="feature.icon" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
            </svg>
          </span>
          <h3 class="mt-5 text-lg font-semibold">{{ t(`landing.features.${feature.key}.title`) }}</h3>
          <p class="mt-2 leading-7 text-slate-600 dark:text-slate-400">{{ t(`landing.features.${feature.key}.description`) }}</p>
        </article>
      </div>
    </section>

    <section class="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
      <div class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="text-sm font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">{{ t('landing.templatesEyebrow') }}</p>
            <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{{ t('landing.templatesTitle') }}</h2>
          </div>
          <p class="max-w-xl leading-7 text-slate-600 dark:text-slate-400">{{ t('landing.templatesDescription') }}</p>
        </div>
        <div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <article
            v-for="template in templates"
            :key="template.id"
            class="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-black/20"
          >
            <div class="relative aspect-[16/9] overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
              <button
                class="block size-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sky-500"
                type="button"
                :aria-label="t('landing.expandPreview', { title: t(`landing.templates.${template.titleKey}.title`) })"
                @click="selectedTemplate = template"
              >
                <img
                  class="size-full object-contain"
                  :src="`/screenshots/${template.image}`"
                  :alt="t(`landing.templates.${template.titleKey}.imageAlt`)"
                  loading="lazy"
                  width="1200"
                  height="675"
                />
              </button>
              <span class="pointer-events-none absolute end-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-slate-500 shadow-sm dark:bg-slate-900/90 dark:text-slate-400">{{ t('landing.templatePreviewBadge') }}</span>
            </div>
            <div class="p-4">
              <h3 class="font-semibold">{{ t(`landing.templates.${template.titleKey}.title`) }}</h3>
              <p class="mt-1 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{{ t(`landing.templates.${template.titleKey}.description`) }}</p>
              <RouterLink
                class="mx-auto mt-4 flex min-h-10 w-fit items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 sm:mx-0 dark:bg-sky-500 dark:hover:bg-sky-400 dark:focus-visible:ring-offset-slate-900"
                :to="{ name: 'editor', query: { template: template.id } }"
              >
                {{ t('landing.useTemplate') }}
                <svg aria-hidden="true" class="size-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
                </svg>
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <Teleport to="body">
      <div
        v-if="selectedTemplate"
        class="fixed inset-0 z-50 grid place-items-center bg-slate-950/80 p-4 backdrop-blur-sm"
        @click.self="closePreview"
      >
        <section
          ref="previewDialog"
          class="w-full max-w-6xl rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 shadow-2xl outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:p-5"
          role="dialog"
          aria-modal="true"
          :aria-label="t('landing.templates.' + selectedTemplate.titleKey + '.title')"
          tabindex="-1"
          @keydown.esc.stop.prevent="closePreview"
        >
          <header class="mb-3 flex items-center justify-between gap-4">
            <h2 class="font-semibold">{{ t(`landing.templates.${selectedTemplate.titleKey}.title`) }}</h2>
            <button
              class="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              type="button"
              :aria-label="t('landing.closePreview')"
              :title="t('landing.closePreview')"
              @click="closePreview"
            >
              <svg aria-hidden="true" class="size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" />
              </svg>
            </button>
          </header>
          <img
            class="mx-auto max-h-[75vh] w-full rounded-lg object-contain"
            :src="`/screenshots/${selectedTemplate.image}`"
            :alt="t(`landing.templates.${selectedTemplate.titleKey}.imageAlt`)"
            width="1200"
            height="675"
          />
        </section>
      </div>
    </Teleport>

    <AppFooter />
  </div>
</template>
