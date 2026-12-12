<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import TemplateSelector from '../toolbar/TemplateSelector.vue'

const props = defineProps({
  open: Boolean,
  hasSavedDiagram: Boolean,
  hasDiagramContent: Boolean,
})

const emit = defineEmits(['continue', 'blank', 'template'])
const { t } = useI18n()
const choosingTemplate = ref(false)
const pendingChoice = ref(null)

watch(() => props.open, (open) => {
  if (open) {
    choosingTemplate.value = false
    pendingChoice.value = null
  }
})

function requestChoice(choice) {
  if (props.hasDiagramContent) {
    pendingChoice.value = choice
    return
  }
  applyChoice(choice)
}

function applyChoice(choice) {
  pendingChoice.value = null
  choosingTemplate.value = false
  if (choice.kind === 'blank') {
    emit('blank')
  } else {
    emit('template', choice.id)
  }
}

function selectTemplate(id) {
  requestChoice({ kind: 'template', id })
}
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
    role="presentation"
  >
    <section
      class="my-auto w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-7"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="pendingChoice ? 'start-confirm-title' : 'start-modal-title'"
    >
      <template v-if="pendingChoice">
        <h2 id="start-confirm-title" class="text-xl font-semibold text-slate-900 dark:text-slate-100">
          {{ t('templates.confirmTitle') }}
        </h2>
        <p class="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{{ t('templates.confirmOverwrite') }}</p>
        <div class="mt-6 flex flex-wrap justify-end gap-3">
          <button
            class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            type="button"
            @click="pendingChoice = null"
          >
            {{ t('templates.cancel') }}
          </button>
          <button
            class="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            type="button"
            @click="applyChoice(pendingChoice)"
          >
            {{ t('templates.confirmReplace') }}
          </button>
        </div>
      </template>

      <template v-else-if="choosingTemplate">
        <div class="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="start-modal-title" class="text-xl font-semibold text-slate-900 dark:text-slate-100">{{ t('templates.chooseTemplate') }}</h2>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">{{ t('templates.chooseDescription') }}</p>
          </div>
          <button
            class="shrink-0 rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            type="button"
            @click="choosingTemplate = false"
          >
            {{ t('templates.back') }}
          </button>
        </div>
        <TemplateSelector mode="grid" @select="selectTemplate" />
      </template>

      <template v-else>
        <h1 id="start-modal-title" class="text-2xl font-bold text-slate-900 dark:text-slate-100">{{ t('templates.startTitle') }}</h1>
        <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{{ t('templates.startDescription') }}</p>
        <div class="mt-6 grid gap-3">
          <button
            v-if="hasSavedDiagram"
            class="rounded-xl border border-blue-300 bg-blue-50 p-4 text-start transition hover:border-blue-500 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/50 dark:hover:bg-blue-950"
            type="button"
            @click="emit('continue')"
          >
            <span class="block font-semibold text-blue-900 dark:text-blue-100">{{ t('templates.continue') }}</span>
            <span class="mt-1 block text-sm text-blue-800/80 dark:text-blue-200/80">{{ t('templates.continueDescription') }}</span>
          </button>
          <button
            class="rounded-xl border border-slate-200 p-4 text-start transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:hover:border-slate-500 dark:hover:bg-slate-800"
            type="button"
            @click="requestChoice({ kind: 'blank' })"
          >
            <span class="block font-semibold">{{ t('templates.blankCanvas') }}</span>
            <span class="mt-1 block text-sm text-slate-600 dark:text-slate-400">{{ t('templates.blankDescription') }}</span>
          </button>
          <button
            class="rounded-xl border border-slate-200 p-4 text-start transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:hover:border-slate-500 dark:hover:bg-slate-800"
            type="button"
            @click="choosingTemplate = true"
          >
            <span class="block font-semibold">{{ t('templates.useTemplate') }}</span>
            <span class="mt-1 block text-sm text-slate-600 dark:text-slate-400">{{ t('templates.templateDescription') }}</span>
          </button>
        </div>
      </template>
    </section>
  </div>
</template>
