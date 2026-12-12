<script setup>
import { onMounted, onUnmounted } from 'vue'

defineProps({
  open: Boolean,
  label: {
    type: String,
    default: 'Panel',
  },
})

const emit = defineEmits(['close'])

function onKeydown(event) {
  if (event.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-40 flex items-end" role="presentation">
      <button
        class="absolute inset-0 h-full w-full bg-slate-950/35"
        type="button"
        :aria-label="label"
        @click="emit('close')"
      />
      <section
        class="relative z-10 flex max-h-[78vh] w-full flex-col overflow-hidden rounded-t-2xl border-t border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        role="dialog"
        aria-modal="true"
      >
        <div class="relative flex justify-center border-b border-slate-200 py-2 dark:border-slate-800">
          <button
            class="absolute end-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            type="button"
            :aria-label="label"
            @click="emit('close')"
          >
            <svg aria-hidden="true" class="size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" />
            </svg>
          </button>
          <button
            class="rounded-full px-10 py-1"
            type="button"
            :aria-label="label"
            @click="emit('close')"
          >
            <span class="block h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-600" />
          </button>
        </div>
        <div class="min-h-0 flex-1 overflow-y-auto">
          <slot />
        </div>
      </section>
    </div>
  </Teleport>
</template>
