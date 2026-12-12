<script setup>
import { useI18n } from 'vue-i18n'
import AppFooter from '../components/ui/AppFooter.vue'

const { t } = useI18n()
</script>

<template>
  <div class="flex flex-1 flex-col">
    <section class="mx-auto w-full max-w-4xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
      <p class="text-sm font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">{{ t('privacy.eyebrow') }}</p>
      <h1 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{{ t('privacy.title') }}</h1>
      <p class="mt-5 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">{{ t('privacy.intro') }}</p>

      <div class="mt-10 space-y-4">
        <article
          v-for="section in ['storage', 'servers', 'tracking']"
          :key="section"
          class="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-7"
        >
          <h2 class="text-lg font-semibold">{{ t(`privacy.sections.${section}.title`) }}</h2>
          <p class="mt-3 leading-7 text-slate-600 dark:text-slate-400">{{ t(`privacy.sections.${section}.body`) }}</p>
        </article>
      </div>

      <div class="mt-8 border-t border-slate-200 pt-6 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
        <p>
          {{ t('privacy.questions') }}
          <a class="font-medium text-sky-700 hover:underline dark:text-sky-400" href="mailto:omidbolandy@gmail.com">omidbolandy@gmail.com</a>
        </p>
      </div>
    </section>
    <AppFooter />
  </div>
</template>
