<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { DIAGRAM_TEMPLATES } from '../../templates/index.js'

defineProps({
  mode: {
    type: String,
    default: 'compact',
  },
})

const emit = defineEmits(['select'])
const { t } = useI18n()
const isOpen = ref(false)

function chooseTemplate(id) {
  isOpen.value = false
  emit('select', id)
}
</script>

<template>
  <div v-if="mode === 'grid'" class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
    <button
      v-for="template in DIAGRAM_TEMPLATES"
      :key="template.id"
      class="group rounded-xl border border-slate-200 bg-white p-4 text-start transition hover:border-blue-400 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-500"
      type="button"
      @click="chooseTemplate(template.id)"
    >
      <span class="mb-3 grid aspect-[16/7] place-items-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-slate-50 text-slate-400 transition group-hover:border-blue-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-500">
        <svg aria-hidden="true" class="size-8" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="4" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.5" />
          <rect x="15" y="14" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.5" />
          <path d="M9 7h3a3 3 0 0 1 3 3v4" stroke="currentColor" stroke-linecap="round" stroke-width="1.5" />
        </svg>
      </span>
      <span class="block font-semibold text-slate-900 dark:text-slate-100">{{ t(template.nameKey) }}</span>
      <span class="mt-1 block text-sm leading-5 text-slate-600 dark:text-slate-400">{{ t(template.descriptionKey) }}</span>
    </button>
  </div>

  <div v-else class="relative">
    <button
      class="inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 px-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800 max-[389px]:h-7 max-[389px]:gap-0.5 max-[389px]:px-1.5 max-[324px]:h-6 max-[324px]:gap-0 max-[324px]:px-1 lg:h-10 lg:gap-2 lg:px-3"
      type="button"
      :aria-expanded="isOpen"
      aria-haspopup="true"
      :aria-label="t('templates.chooseTemplate')"
      @click="isOpen = !isOpen"
    >
      <svg aria-hidden="true" class="size-4" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h3A1.5 1.5 0 0 1 10 5.5v3A1.5 1.5 0 0 1 8.5 10h-3A1.5 1.5 0 0 1 4 8.5v-3ZM14 5.5A1.5 1.5 0 0 1 15.5 4h3A1.5 1.5 0 0 1 20 5.5v3A1.5 1.5 0 0 1 18.5 10h-3A1.5 1.5 0 0 1 14 8.5v-3ZM4 15.5A1.5 1.5 0 0 1 5.5 14h3a1.5 1.5 0 0 1 1.5 1.5v3A1.5 1.5 0 0 1 8.5 20h-3A1.5 1.5 0 0 1 4 18.5v-3ZM14 15.5a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5v-3Z" stroke="currentColor" stroke-width="1.5" />
      </svg>
      <span class="hidden xl:inline">{{ t('templates.chooseTemplate') }}</span>
    </button>
    <Teleport to="body">
      <div
        v-if="isOpen"
        class="fixed left-1/2 top-24 z-[60] max-h-[calc(100dvh-7rem)] w-[calc(100vw-1rem)] max-w-[42rem] -translate-x-1/2 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:top-20 sm:max-h-[calc(100dvh-6rem)] sm:w-[calc(100vw-2rem)] sm:p-4"
        role="menu"
      >
        <h2 class="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">{{ t('templates.chooseTemplate') }}</h2>
        <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            v-for="template in DIAGRAM_TEMPLATES"
            :key="template.id"
            class="min-w-0 rounded-lg border border-slate-200 p-3 text-start hover:border-blue-400 hover:bg-slate-50 dark:border-slate-700 dark:hover:border-blue-500 dark:hover:bg-slate-800"
            type="button"
            role="menuitem"
            @click="chooseTemplate(template.id)"
          >
            <span class="block break-words text-sm font-semibold text-slate-900 dark:text-white">{{ t(template.nameKey) }}</span>
            <span class="mt-1 block break-words text-xs leading-5 text-slate-600 dark:text-slate-400">{{ t(template.descriptionKey) }}</span>
          </button>
        </div>
      </div>
    </Teleport>
  </div>
</template>
