<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <footer class="mt-auto border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
    <div class="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-sm text-slate-600 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p>{{ t('footer.poweredBy') }}</p>
      <nav class="flex items-center gap-5" :aria-label="t('navigation.footer')">
        <RouterLink class="hover:text-sky-600 dark:hover:text-sky-400" to="/editor">{{ t('navigation.editor') }}</RouterLink>
        <RouterLink class="hover:text-sky-600 dark:hover:text-sky-400" to="/privacy">{{ t('navigation.privacy') }}</RouterLink>
        <RouterLink class="hover:text-sky-600 dark:hover:text-sky-400" to="/contact">{{ t('navigation.contact') }}</RouterLink>
      </nav>
    </div>
  </footer>
</template>
