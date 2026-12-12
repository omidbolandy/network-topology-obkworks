<script setup>
import { onMounted, onUnmounted } from 'vue'

defineProps({
  open: Boolean,
  side: {
    type: String,
    default: 'left',
  },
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
    <div v-if="open" class="fixed inset-0 z-40" dir="ltr" role="presentation">
      <button
        class="absolute inset-0 h-full w-full bg-slate-950/35"
        type="button"
        :aria-label="label"
        @click="emit('close')"
      />
      <aside
        class="absolute inset-y-0 flex w-[min(22rem,85vw)] flex-col overflow-hidden border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        :class="side === 'right' ? 'right-0 border-s' : 'left-0 border-e'"
        role="dialog"
        aria-modal="true"
      >
        <button
          class="absolute end-3 top-3 z-10 rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          type="button"
          :aria-label="label"
          @click="emit('close')"
        >
          <svg aria-hidden="true" class="size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" />
          </svg>
        </button>
        <slot />
      </aside>
    </div>
  </Teleport>
</template>
