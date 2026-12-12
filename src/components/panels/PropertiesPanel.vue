<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useVueFlow } from '@vue-flow/core'
import { EDGE_TYPE_MAP, EDGE_TYPES } from '../../utils/edgeTypes.js'
import { NODE_TYPES, NODE_TYPE_MAP } from '../../utils/nodeTypes.js'

const props = defineProps({
  selectedElement: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['history-change'])
const { t } = useI18n()
const { updateNodeData, updateEdgeData, findNode, findEdge } = useVueFlow('topology')
const selectedNode = computed(() => {
  if (props.selectedElement?.kind !== 'node') {
    return null
  }
  const node = findNode(props.selectedElement.id)
  return node ? { id: node.id, data: node.data } : null
})
const selectedEdge = computed(() => {
  if (props.selectedElement?.kind !== 'edge') {
    return null
  }
  const edge = findEdge(props.selectedElement.id)
  return edge ? { id: edge.id, data: edge.data } : null
})
const selectedEdgeType = computed(() => EDGE_TYPE_MAP[selectedEdge.value?.data?.edgeType] || EDGE_TYPE_MAP.ethernet)

function setNodeData(data) {
  if (selectedNode.value) {
    updateNodeData(selectedNode.value.id, data)
    emit('history-change')
  }
}

function setEdgeData(data) {
  if (selectedEdge.value) {
    updateEdgeData(selectedEdge.value.id, data)
    emit('history-change')
  }
}
</script>

<template>
  <aside class="min-h-0 overflow-y-auto border-t border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 lg:col-start-2 lg:row-start-2 lg:border-t-0 lg:border-s xl:col-start-3 xl:row-start-1">
    <div class="border-b border-slate-200 p-4 dark:border-slate-800">
      <h2 class="text-base font-semibold text-slate-900 dark:text-slate-100">{{ t('properties.title') }}</h2>
      <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {{ selectedElement ? t(selectedNode ? 'properties.nodeSubtitle' : 'properties.edgeSubtitle') : t('properties.empty') }}
      </p>
    </div>

    <div v-if="selectedNode" class="space-y-4 p-4">
      <label class="block text-sm font-medium">
        <span>{{ t('properties.label') }}</span>
        <input
          class="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          :value="selectedNode.data.label || ''"
          :placeholder="t(NODE_TYPE_MAP[selectedNode.data.type]?.labelKey || 'nodes.types.genericDevice')"
          maxlength="80"
          type="text"
          @input="setNodeData({ label: $event.target.value })"
        />
      </label>

      <label class="block text-sm font-medium">
        <span>{{ t('properties.ipAddress') }}</span>
        <input
          class="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          :value="selectedNode.data.ipAddress || ''"
          dir="ltr"
          maxlength="64"
          placeholder="192.168.1.1"
          type="text"
          @input="setNodeData({ ipAddress: $event.target.value })"
        />
      </label>

      <label class="block text-sm font-medium">
        <span>{{ t('properties.description') }}</span>
        <textarea
          class="mt-1.5 min-h-20 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          :value="selectedNode.data.description || ''"
          maxlength="500"
          rows="3"
          @input="setNodeData({ description: $event.target.value })"
        />
      </label>

      <label class="block text-sm font-medium">
        <span>{{ t('properties.nodeType') }}</span>
        <select
          class="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          :value="selectedNode.data.type"
          @change="setNodeData({ type: $event.target.value })"
        >
          <option v-for="node in NODE_TYPES" :key="node.type" :value="node.type">{{ t(node.labelKey) }}</option>
        </select>
      </label>

      <label class="block text-sm font-medium">
        <span>{{ t('properties.status') }}</span>
        <select
          class="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          :value="selectedNode.data.status || 'Unknown'"
          @change="setNodeData({ status: $event.target.value })"
        >
          <option value="Up">{{ t('properties.statuses.up') }}</option>
          <option value="Down">{{ t('properties.statuses.down') }}</option>
          <option value="Degraded">{{ t('properties.statuses.degraded') }}</option>
          <option value="Unknown">{{ t('properties.statuses.unknown') }}</option>
        </select>
      </label>

      <div>
        <label class="block text-sm font-medium" for="node-color">{{ t('properties.color') }}</label>
        <div class="mt-1.5 flex items-center gap-3">
          <input
            id="node-color"
            class="size-10 cursor-pointer rounded border-0 bg-transparent p-0"
            :value="selectedNode.data.color || '#0284c7'"
            type="color"
            @input="setNodeData({ color: $event.target.value })"
          />
          <button class="text-xs font-medium text-sky-700 hover:underline dark:text-sky-400" type="button" @click="setNodeData({ color: null })">
            {{ t('properties.resetColor') }}
          </button>
        </div>
      </div>
    </div>

    <div v-else-if="selectedEdge" class="space-y-4 p-4">
      <label class="block text-sm font-medium">
        <span>{{ t('properties.edgeType') }}</span>
        <select
          class="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          :value="selectedEdgeType.type"
          @change="setEdgeData({ edgeType: $event.target.value })"
        >
          <option v-for="edge in EDGE_TYPES" :key="edge.type" :value="edge.type">{{ t(edge.labelKey) }}</option>
        </select>
      </label>

      <label class="block text-sm font-medium">
        <span>{{ t('properties.bandwidthLabel') }}</span>
        <input
          class="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          :value="selectedEdge.data.bandwidthLabel || ''"
          dir="ltr"
          maxlength="20"
          placeholder="1Gbps"
          type="text"
          @input="setEdgeData({ bandwidthLabel: $event.target.value })"
        />
      </label>

      <div>
        <label class="block text-sm font-medium" for="edge-color">{{ t('properties.color') }}</label>
        <div class="mt-1.5 flex items-center gap-3">
          <input
            id="edge-color"
            class="size-10 cursor-pointer rounded border-0 bg-transparent p-0"
            :value="selectedEdge.data.color || selectedEdgeType.defaultColor"
            type="color"
            @input="setEdgeData({ color: $event.target.value })"
          />
          <button class="text-xs font-medium text-sky-700 hover:underline dark:text-sky-400" type="button" @click="setEdgeData({ color: null })">
            {{ t('properties.resetColor') }}
          </button>
        </div>
      </div>

      <label class="flex items-center gap-3 text-sm font-medium">
        <input
          class="size-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
          :checked="Boolean(selectedEdge.data.animation)"
          type="checkbox"
          @change="setEdgeData({ animation: $event.target.checked })"
        />
        {{ t('properties.animateFlow') }}
      </label>
    </div>
  </aside>
</template>
