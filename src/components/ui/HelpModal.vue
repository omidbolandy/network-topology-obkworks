<script setup>
import { nextTick, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])
const { t } = useI18n()
const dialog = ref(null)
let previousFocus = null

watch(() => props.open, async (open) => {
  if (open) {
    previousFocus = document.activeElement
    await nextTick()
    dialog.value?.focus()
  } else {
    previousFocus?.focus?.()
    previousFocus = null
  }
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4 backdrop-blur-sm"
      @click.self="emit('close')"
    >
      <section
        ref="dialog"
        class="max-h-[min(85vh,48rem)] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-modal-title"
        tabindex="-1"
        @keydown.esc.stop.prevent="emit('close')"
      >
        <header class="flex items-center justify-between gap-4">
          <h2 id="help-modal-title" class="text-xl font-bold">{{ t('help.title') }}</h2>
          <button
            class="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            type="button"
            :aria-label="t('help.close')"
            @click="emit('close')"
          >
            <svg aria-hidden="true" class="size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" />
            </svg>
          </button>
        </header>

        <section class="mt-6">
          <h3 class="font-semibold">{{ t('help.shortcutsTitle') }}</h3>
          <dl class="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-700">
            <div v-for="shortcut in ['undo', 'redo', 'copy', 'paste', 'delete', 'help']" :key="shortcut" class="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <dt>{{ t(`help.shortcuts.${shortcut}`) }}</dt>
              <dd class="shrink-0 rounded-md bg-slate-100 px-2 py-1 font-mono text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-200" dir="ltr">
                {{ t(`help.keys.${shortcut}`) }}
              </dd>
            </div>
          </dl>
        </section>

        <section class="mt-6">
          <h3 class="font-semibold">{{ t('help.connectionsTitle') }}</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{{ t('help.connectionsBody') }}</p>
        </section>

        <section class="mt-6">
          <h3 class="font-semibold">{{ t('help.statusTitle') }}</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{{ t('help.statusBody') }}</p>
          <ul class="mt-3 space-y-2 text-sm">
            <li v-for="status in ['up', 'down', 'degraded', 'unknown']" :key="status" class="flex gap-2">
              <span class="font-semibold">{{ t(`properties.statuses.${status}`) }}:</span>
              <span class="text-slate-600 dark:text-slate-300">{{ t(`help.statuses.${status}`) }}</span>
            </li>
          </ul>
        </section>
      </section>
    </div>
  </Teleport>
</template>
