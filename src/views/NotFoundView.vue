<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section class="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-6 text-center">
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
</template>
