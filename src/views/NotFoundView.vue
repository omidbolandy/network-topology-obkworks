<script setup>
import { useI18n } from 'vue-i18n'
import AppFooter from '../components/ui/AppFooter.vue'

const { t } = useI18n()
</script>

<template>
  <div class="flex flex-1 flex-col">
    <section class="mx-auto flex min-h-[60vh] w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 py-12 text-center">
      <p class="text-sm font-semibold uppercase tracking-wide text-slate-500">404</p>
      <h1 class="mt-3 text-3xl font-semibold">{{ t('notFound.title') }}</h1>
      <p class="mt-3 max-w-lg text-slate-600 dark:text-slate-300">{{ t('notFound.description') }}</p>
      <RouterLink
        class="mt-8 rounded bg-slate-900 px-5 py-2.5 text-white dark:bg-white dark:text-slate-900"
        to="/"
      >
        {{ t('notFound.backHome') }}
      </RouterLink>
    </section>
    <AppFooter />
  </div>
</template>
