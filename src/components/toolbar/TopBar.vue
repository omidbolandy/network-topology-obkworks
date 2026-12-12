<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSettingsStore } from '../../stores/settingsStore.js'
import HelpModal from '../ui/HelpModal.vue'
import TemplateSelector from './TemplateSelector.vue'

defineProps({
  canUndo: Boolean,
  canRedo: Boolean,
  canCopy: Boolean,
  canPaste: Boolean,
  canDelete: Boolean,
  canExportImage: Boolean,
  helpOpen: Boolean,
})

const emit = defineEmits([
  'undo',
  'redo',
  'copy',
  'paste',
  'delete',
  'open-help',
  'close-help',
  'select-template',
  'export-png',
  'export-pdf',
  'export-json',
  'import-json',
])
const { t } = useI18n()
const settings = useSettingsStore()
const exportMenuOpen = ref(false)
const importInput = ref(null)

function openImportPicker() {
  exportMenuOpen.value = false
  importInput.value?.click()
}

function onImportFile(event) {
  const [file] = event.target.files || []
  event.target.value = ''
  if (file) {
    emit('import-json', file)
  }
}
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/95">
    <div class="mx-auto grid w-full max-w-[1800px] grid-cols-2 grid-rows-[auto_auto] items-center gap-x-2 gap-y-1 px-3 py-2 max-[389px]:gap-x-1 max-[389px]:px-1.5 max-[389px]:py-1.5 max-[324px]:px-1 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:grid-rows-1 sm:gap-3 sm:px-3 lg:gap-4 lg:px-6 lg:py-3">
        <RouterLink
          class="col-span-2 row-start-1 flex shrink-0 items-center justify-self-center gap-1.5 rounded-lg px-1 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 max-[389px]:gap-1 max-[389px]:py-1 sm:col-span-1 sm:row-start-auto sm:justify-self-start sm:px-1.5 lg:gap-2 lg:px-2"
          to="/"
          :aria-label="t('toolbar.home')"
          :title="t('toolbar.home')"
        >
          <svg aria-hidden="true" class="size-5 rtl:rotate-180" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5m0 0 6 6m-6-6 6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
          </svg>
          <span class="flex items-center gap-2" dir="ltr">
            <img alt="" class="size-7 shrink-0 rounded-full object-contain max-[389px]:size-6 lg:size-8" src="/obk-logo.png" />
            <span aria-hidden="true" class="h-5 border-l border-slate-400 dark:border-slate-600 max-[389px]:h-4"></span>
            <span>Topology</span>
          </span>
        </RouterLink>

        <div class="col-start-1 row-start-2 flex shrink-0 flex-nowrap items-center justify-self-start gap-0 max-[389px]:gap-0 sm:col-start-2 sm:row-start-1 sm:justify-self-center sm:gap-0.5 lg:gap-1" role="toolbar" :aria-label="t('toolbar.title')">
          <button
            class="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800 max-[389px]:p-1 max-[324px]:p-0.5 lg:p-2"
            type="button"
            :aria-label="t('toolbar.undo')"
            :title="t('toolbar.undoHint')"
            aria-keyshortcuts="Control+Z Meta+Z"
            :disabled="!canUndo"
            @click="emit('undo')"
          >
            <svg aria-hidden="true" class="size-4 max-[389px]:size-3.5 max-[324px]:size-3 lg:size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 14 4 9l5-5M4 9h9a7 7 0 0 1 0 14h-2" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
            </svg>
          </button>
          <button
            class="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800 max-[389px]:p-1 max-[324px]:p-0.5 lg:p-2"
            type="button"
            :aria-label="t('toolbar.redo')"
            :title="t('toolbar.redoHint')"
            aria-keyshortcuts="Control+Y Meta+Y Control+Shift+Z Meta+Shift+Z"
            :disabled="!canRedo"
            @click="emit('redo')"
          >
            <svg aria-hidden="true" class="size-4 max-[389px]:size-3.5 max-[324px]:size-3 lg:size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="m15 14 5-5-5-5m5 5h-9a7 7 0 0 0 0 14h2" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
            </svg>
          </button>
          <span class="mx-0.5 h-5 border-s border-slate-200 dark:border-slate-700 max-[389px]:mx-px max-[389px]:h-4 max-[324px]:mx-0 lg:mx-1 lg:h-6" aria-hidden="true" />
          <button
            class="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800 max-[389px]:p-1 max-[324px]:p-0.5 lg:p-2"
            type="button"
            :aria-label="t('toolbar.copy')"
            :title="t('toolbar.copyHint')"
            aria-keyshortcuts="Control+C Meta+C"
            :disabled="!canCopy"
            @click="emit('copy')"
          >
            <svg aria-hidden="true" class="size-4 max-[389px]:size-3.5 max-[324px]:size-3 lg:size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.7" />
              <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" stroke="currentColor" stroke-width="1.7" />
            </svg>
          </button>
          <button
            class="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800 max-[389px]:p-1 max-[324px]:p-0.5 lg:p-2"
            type="button"
            :aria-label="t('toolbar.paste')"
            :title="t('toolbar.pasteHint')"
            aria-keyshortcuts="Control+V Meta+V"
            :disabled="!canPaste"
            @click="emit('paste')"
          >
            <svg aria-hidden="true" class="size-4 max-[389px]:size-3.5 max-[324px]:size-3 lg:size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 4.5h6M9 3h6a1.5 1.5 0 0 1 1.5 1.5V6H7.5V4.5A1.5 1.5 0 0 1 9 3Zm-1.5 3H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
              <path d="M15 12h6m-3-3v6" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" />
            </svg>
          </button>
          <button
            class="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800 max-[389px]:p-1 max-[324px]:p-0.5 lg:p-2"
            type="button"
            :aria-label="t('toolbar.delete')"
            :title="t('toolbar.deleteHint')"
            aria-keyshortcuts="Delete Backspace"
            :disabled="!canDelete"
            @click="emit('delete')"
          >
            <svg aria-hidden="true" class="size-4 max-[389px]:size-3.5 max-[324px]:size-3 lg:size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 7h16m-10 4v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
            </svg>
          </button>
          <span class="mx-0.5 h-5 border-s border-slate-200 dark:border-slate-700 max-[389px]:mx-px max-[389px]:h-4 max-[324px]:mx-0 lg:mx-1 lg:h-6" aria-hidden="true" />
          <button
            class="rounded-lg p-1.5 font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 max-[389px]:p-1 max-[324px]:p-0.5 lg:p-2"
            type="button"
            :aria-label="t('toolbar.help')"
            :title="t('toolbar.helpHint')"
            aria-keyshortcuts="?"
            @click="emit('open-help')"
          >
            <span aria-hidden="true" class="grid size-4 place-items-center rounded-full border border-current text-xs max-[389px]:size-3 max-[389px]:text-[10px] max-[324px]:size-2.5 lg:size-5 lg:text-sm">?</span>
          </button>
        </div>

      <div class="col-start-2 row-start-2 flex w-full shrink-0 flex-nowrap items-center justify-self-end justify-end gap-1 max-[389px]:gap-0.5 max-[324px]:gap-0 sm:col-start-3 sm:row-start-1 sm:w-auto sm:justify-self-end sm:gap-1.5 lg:gap-2">
        <TemplateSelector @select="emit('select-template', $event)" />
        <div class="relative">
          <button
            class="inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 px-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800 max-[389px]:h-7 max-[389px]:gap-0.5 max-[389px]:px-1.5 max-[324px]:h-6 max-[324px]:gap-0 max-[324px]:px-1 lg:h-10 lg:gap-2 lg:px-3"
            type="button"
            :aria-expanded="exportMenuOpen"
            aria-haspopup="true"
            :aria-label="t('export.menu')"
            @click="exportMenuOpen = !exportMenuOpen"
          >
            <svg aria-hidden="true" class="size-4" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 15V3m0 0L8 7m4-4 4 4M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
            </svg>
            <span class="hidden xl:inline">{{ t('export.menu') }}</span>
          </button>
          <div
            v-if="exportMenuOpen"
            class="absolute end-0 top-full z-50 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900"
            role="menu"
          >
            <button
              class="w-full rounded-lg px-3 py-2 text-start text-sm hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-slate-800"
              type="button"
              role="menuitem"
              :disabled="!canExportImage"
              @click="exportMenuOpen = false; emit('export-png')"
            >
              {{ t('export.png') }}
            </button>
            <button
              class="w-full rounded-lg px-3 py-2 text-start text-sm hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-slate-800"
              type="button"
              role="menuitem"
              :disabled="!canExportImage"
              @click="exportMenuOpen = false; emit('export-pdf')"
            >
              {{ t('export.pdf') }}
            </button>
            <button
              class="w-full rounded-lg px-3 py-2 text-start text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
              type="button"
              role="menuitem"
              @click="exportMenuOpen = false; emit('export-json')"
            >
              {{ t('export.json') }}
            </button>
            <span class="my-1 block border-t border-slate-200 dark:border-slate-700" aria-hidden="true" />
            <button
              class="w-full rounded-lg px-3 py-2 text-start text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
              type="button"
              role="menuitem"
              @click="openImportPicker"
            >
              {{ t('export.importJson') }}
            </button>
            <input
              ref="importInput"
              class="sr-only"
              type="file"
              accept=".json,application/json"
              @change="onImportFile"
            />
          </div>
        </div>
        <button
          class="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800 max-[389px]:size-7 max-[324px]:size-6 lg:size-10"
          type="button"
          :aria-label="t('theme.switchTo', { theme: t(`theme.${settings.theme === 'dark' ? 'light' : 'dark'}`) })"
          :title="t('theme.switchTo', { theme: t(`theme.${settings.theme === 'dark' ? 'light' : 'dark'}`) })"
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
          class="h-8 min-w-10 shrink-0 rounded-lg border border-slate-200 px-2 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800 max-[389px]:h-7 max-[389px]:min-w-8 max-[389px]:px-1 max-[324px]:h-6 max-[324px]:min-w-7 max-[324px]:px-0.5 lg:h-10 lg:min-w-12 lg:px-3"
          type="button"
          :aria-label="t('language.switchTo', { language: t(`language.${settings.locale === 'fa' ? 'en' : 'fa'}`) })"
          @click="settings.toggleLocale"
        >
          {{ settings.locale === 'fa' ? 'EN' : 'FA' }}
        </button>
      </div>
    </div>
    <HelpModal :open="helpOpen" @close="emit('close-help')" />
  </header>
</template>
