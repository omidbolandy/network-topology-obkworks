<script setup>
import { computed } from 'vue'
import { Handle, Position } from '@vue-flow/core'
import { useI18n } from 'vue-i18n'
import { NODE_TYPE_MAP } from '../../utils/nodeTypes.js'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
})

const { t } = useI18n()
const node = computed(() => NODE_TYPE_MAP[props.data.type] || NODE_TYPE_MAP['generic-device'])
const status = computed(() => props.data.status || 'Unknown')
const label = computed(() => props.data.label || t(node.value.labelKey))
const nodeStyle = computed(() => ({
  borderColor: status.value === 'Down' ? '#ef4444' : props.data.color || undefined,
}))

const categoryStyles = {
  network: 'border-sky-400 dark:border-sky-500',
  serverStorage: 'border-violet-400 dark:border-violet-500',
  endpoints: 'border-emerald-400 dark:border-emerald-500',
  wanCloud: 'border-amber-400 dark:border-amber-500',
  other: 'border-slate-400 dark:border-slate-500',
}
</script>

<template>
  <div
    class="network-node relative flex min-w-40 items-center gap-3 rounded-xl border bg-white px-3 py-3 text-slate-900 shadow-md shadow-slate-900/10 transition dark:bg-slate-800 dark:text-slate-100"
    :class="[
      categoryStyles[node.category],
      status === 'Down' ? 'border-2 opacity-75' : data.color ? 'border-2' : '',
      selected ? 'ring-2 ring-sky-500 ring-offset-2 ring-offset-slate-50 dark:ring-offset-slate-950' : '',
    ]"
    :style="nodeStyle"
    :aria-label="`${label} — ${t(`properties.statuses.${status.toLowerCase()}`)}`"
    :data-node-type="node.type"
    :data-node-status="status.toLowerCase()"
    role="group"
  >
    <Handle type="target" :position="Position.Left" />
    <span class="network-node-icon grid size-10 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-100" v-html="node.icon"></span>
    <span class="min-w-0 max-w-[18rem]">
      <span class="block break-words text-sm font-semibold leading-5">{{ label }}</span>
      <span class="mt-1 block text-xs text-slate-500 dark:text-slate-400">{{ t(`nodes.categories.${node.category}`) }}</span>
      <span
        v-if="status !== 'Unknown'"
        class="mt-1 inline-flex items-center gap-1 rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-100"
      >
        <span
          class="size-1.5 rounded-full"
          :class="{
            'bg-emerald-500': status === 'Up',
            'bg-red-500': status === 'Down',
            'bg-amber-400': status === 'Degraded',
          }"
        />
        {{ t(`properties.statuses.${status.toLowerCase()}`) }}
      </span>
    </span>
    <span
      v-if="status !== 'Unknown'"
      class="absolute -right-1 -top-1 size-3 rounded-full border-2 border-white dark:border-slate-800"
      :class="{
        'bg-emerald-500': status === 'Up',
        'bg-red-500': status === 'Down',
        'bg-amber-400': status === 'Degraded',
      }"
      aria-hidden="true"
    />
    <Handle type="source" :position="Position.Right" />
  </div>
</template>
