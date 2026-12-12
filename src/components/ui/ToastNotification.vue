<script setup>
import { onBeforeUnmount, watch } from 'vue'

const props = defineProps({
  message: {
    type: String,
    default: '',
  },
  toastId: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['dismiss'])
let timeout

watch(() => [props.message, props.toastId], ([message]) => {
  window.clearTimeout(timeout)
  if (message) {
    timeout = window.setTimeout(() => emit('dismiss'), 3000)
  }
}, { immediate: true })

onBeforeUnmount(() => window.clearTimeout(timeout))
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="translate-y-2 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-2 opacity-0"
  >
    <div
      v-if="message"
      :key="toastId"
      class="fixed bottom-5 start-1/2 z-[100] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      role="status"
      aria-live="polite"
      dir="auto"
    >
      {{ message }}
    </div>
  </Transition>
</template>
