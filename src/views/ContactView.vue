<script setup>
import { onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '../components/ui/AppFooter.vue'

const { t, locale } = useI18n()
const email = 'omidbolandy@gmail.com'
const copyStatus = ref('idle')
let copyTimer

const contacts = [
  { key: 'gmail', icon: 'gmail', href: `mailto:${email}`, value: email },
  { key: 'github', icon: 'github', href: 'https://github.com/omidbolandy', external: true },
  { key: 'linkedin', icon: 'linkedin', href: 'https://linkedin.com/in/omid-bolandy', external: true },
  { key: 'website', icon: 'website', href: 'https://obkworks.tr', external: true },
  { key: 'telegram', icon: 'telegram', href: 'https://t.me/obkWorksBot', external: true },
]

async function copyEmail() {
  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error('Clipboard API is unavailable')
    }

    await navigator.clipboard.writeText(email)
    copyStatus.value = 'copied'
  } catch (error) {
    console.error('Unable to copy the contact email', error)
    copyStatus.value = 'error'
  }

  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copyStatus.value = 'idle'
  }, 2500)
}

onUnmounted(() => clearTimeout(copyTimer))
</script>

<template>
  <div class="flex flex-1 flex-col">
    <section class="mx-auto w-full max-w-7xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-sm font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">{{ t('contact.eyebrow') }}</p>
        <h1 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{{ t('contact.title') }}</h1>
        <p class="mt-4 leading-7 text-slate-600 dark:text-slate-400">{{ t('contact.description') }}</p>
      </div>

      <div class="contact-card-grid mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="contact in contacts"
          :key="contact.key"
          class="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl hover:shadow-slate-900/10 sm:text-start dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-800 dark:hover:shadow-black/20"
        >
          <a
            class="block rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            :href="contact.href"
            :target="contact.external ? '_blank' : undefined"
            :rel="contact.external ? 'noopener noreferrer' : undefined"
          >
            <span class="mx-auto grid size-12 place-items-center rounded-xl bg-slate-100 text-slate-700 transition group-hover:bg-sky-50 group-hover:text-sky-700 sm:mx-0 dark:bg-slate-800 dark:text-slate-200 dark:group-hover:bg-sky-950 dark:group-hover:text-sky-300">
              <svg aria-hidden="true" class="size-6" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <template v-if="contact.icon === 'gmail'">
                  <path d="M3.5 6.5 12 13l8.5-6.5M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
                </template>
                <template v-else-if="contact.icon === 'github'">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" fill="currentColor" />
                </template>
                <template v-else-if="contact.icon === 'linkedin'">
                  <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.7" />
                  <path d="M8 10v7m0-10v.01M12 17v-7m0 3a3 3 0 0 1 6 0v4" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" />
                </template>
                <template v-else-if="contact.icon === 'website'">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7" />
                  <path d="M3.5 12h17M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18" stroke="currentColor" stroke-width="1.5" />
                </template>
                <template v-else>
                  <path d="m21 3-7.3 18-3.4-7.3L3 10.3 21 3Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
                  <path d="m10.3 13.7 4.3-4.3" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" />
                </template>
              </svg>
            </span>
            <h2 class="mt-5 text-lg font-semibold">{{ t(`contact.cards.${contact.key}.title`) }}</h2>
            <p class="mt-2 min-h-12 break-all text-sm leading-6 text-slate-600 dark:text-slate-400">
              {{ contact.value || t(`contact.cards.${contact.key}.description`) }}
            </p>
            <span v-if="contact.external" class="mt-4 inline-flex items-center justify-center gap-1 text-sm font-medium text-sky-700 sm:justify-start dark:text-sky-400">
              {{ t('contact.openLink') }}
              <svg aria-hidden="true" class="size-4" :class="{ '-scale-x-100': locale === 'fa' }" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
              </svg>
            </span>
          </a>

          <div v-if="contact.key === 'gmail'" class="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              class="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:border-sky-300 hover:bg-sky-50 dark:border-slate-700 dark:hover:border-sky-800 dark:hover:bg-sky-950/50"
              type="button"
              @click="copyEmail"
            >
              <svg aria-hidden="true" class="size-4" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.7" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" stroke-width="1.7" />
              </svg>
              {{ t('contact.copyEmail') }}
            </button>
            <p class="mt-2 min-h-5 text-sm" :class="copyStatus === 'error' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'" aria-live="polite">
              {{ copyStatus === 'copied' ? t('contact.copySuccess') : copyStatus === 'error' ? t('contact.copyError') : '' }}
            </p>
          </div>
        </article>
      </div>
    </section>
    <AppFooter />
  </div>
</template>
