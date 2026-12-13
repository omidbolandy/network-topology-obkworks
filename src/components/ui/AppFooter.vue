<script setup>
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="mt-auto border-t border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
    <div class="mx-auto max-w-7xl px-5 sm:px-8">
      <div class="flex flex-col items-center gap-5 py-5 text-center sm:min-h-[76px] sm:flex-row sm:justify-between sm:gap-6 sm:text-start">
        <nav class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm sm:justify-start" :aria-label="t('navigation.footer')">
          <RouterLink class="transition hover:text-sky-600 dark:hover:text-sky-400" to="/editor">{{ t('navigation.editor') }}</RouterLink>
          <RouterLink class="transition hover:text-sky-600 dark:hover:text-sky-400" to="/privacy">{{ t('navigation.privacy') }}</RouterLink>
          <RouterLink class="transition hover:text-sky-600 dark:hover:text-sky-400" to="/contact">{{ t('navigation.contact') }}</RouterLink>
        </nav>

        <nav class="flex items-center justify-center gap-5" :aria-label="t('footer.socialLinks')">
          <a
            class="transition hover:text-sky-600 dark:hover:text-sky-400"
            href="https://github.com/omidbolandy"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="t('footer.github')"
            :title="t('footer.github')"
          >
            <svg aria-hidden="true" class="size-[17px]" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.31-3.76-1.31-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.67.11 2.96.72.78 1.16 1.78 1.16 3 0 4.29-2.62 5.23-5.11 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
          </a>
          <a
            class="transition hover:text-sky-600 dark:hover:text-sky-400"
            href="https://www.linkedin.com/in/omid-bolandy"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="t('footer.linkedin')"
            :title="t('footer.linkedin')"
          >
            <svg aria-hidden="true" class="size-[17px]" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.23a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.34 18h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.08-1.6 2.2V18h-2.67V9.4h2.56v1.17h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.2 1.78 3.2 4.1Z" />
            </svg>
          </a>
          <a
            class="transition hover:text-sky-600 dark:hover:text-sky-400"
            href="https://t.me/obkWorksBot"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="t('footer.telegram')"
            :title="t('footer.telegram')"
          >
            <svg aria-hidden="true" class="size-[17px]" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M21.8 4.2 18.5 20c-.25 1.12-.91 1.4-1.84.87l-5.08-3.74-2.45 2.36c-.27.27-.5.5-1.02.5l.36-5.17 9.41-8.5c.41-.36-.09-.56-.63-.2L5.62 13.47.6 11.9c-1.1-.34-1.12-1.1.23-1.63L20.47 2.7c.91-.33 1.71.22 1.33 1.5Z" />
            </svg>
          </a>
          <a
            class="transition hover:text-sky-600 dark:hover:text-sky-400"
            href="mailto:omidbolandy@gmail.com"
            :aria-label="t('footer.email')"
            :title="t('footer.email')"
          >
            <svg aria-hidden="true" class="size-[17px]" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.7" />
              <path d="m4 7 8 6 8-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
            </svg>
          </a>
        </nav>
      </div>

      <div class="flex flex-col items-center gap-2 border-t border-slate-200 py-4 text-center text-xs sm:min-h-[48px] sm:flex-row sm:justify-between sm:gap-4 sm:text-start dark:border-slate-800">
        <p class="flex flex-wrap items-center justify-center gap-x-1 sm:justify-start" :dir="locale === 'fa' ? 'rtl' : 'ltr'">
          <bdi dir="ltr">{{ t('footer.copyrightPrefix', { year: currentYear }) }}</bdi>
          <bdi :dir="locale === 'fa' ? 'rtl' : 'ltr'">{{ t('footer.copyrightNotice') }}</bdi>
        </p>
        <p>
          {{ t('footer.builtBy') }}
          <a class="font-semibold text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300" href="https://obkworks.tr" target="_blank" rel="noopener noreferrer">obkworks.tr</a>
        </p>
      </div>
    </div>
  </footer>
</template>
