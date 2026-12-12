<script setup>
import { markRaw, nextTick, ref } from 'vue'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { VueFlow, useVueFlow } from '@vue-flow/core'
import { MiniMap } from '@vue-flow/minimap'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useSettingsStore } from '../../stores/settingsStore.js'
import { useDiagramStore } from '../../stores/diagramStore.js'
import NetworkNode from './NetworkNode.vue'
import NetworkEdge from './NetworkEdge.vue'
import { NODE_TYPE_MAP } from '../../utils/nodeTypes.js'
import { validateConnection } from '../../utils/validateConnection.js'

const emit = defineEmits(['selection-change', 'toast', 'history-change'])
const props = defineProps({
  isMobile: {
    type: Boolean,
    default: false,
  },
  isTablet: {
    type: Boolean,
    default: false,
  },
  showMiniMap: {
    type: Boolean,
    default: false,
  },
})
const { t } = useI18n()
const settings = useSettingsStore()
const diagram = useDiagramStore()
const { nodes, edges } = storeToRefs(diagram)
const showGrid = ref(true)
const gridSize = 20
const nodeTypes = { networkNode: markRaw(NetworkNode) }
const edgeTypes = { networkEdge: markRaw(NetworkEdge) }
const {
  screenToFlowCoordinate,
  zoomIn,
  zoomOut,
  fitView,
  addEdges,
  getViewport,
  setViewport,
} = useVueFlow('topology')
let nextNodeId = 1
let nextEdgeId = 1
let rejectedConnectionReason = null

function createNodeId() {
  let id
  do {
    id = `node-${nextNodeId++}`
  } while (nodes.value.some(node => node.id === id))
  return id
}

function getExportElement() {
  return flowRef.value?.$el
}

function addNodeAtCenter(type) {
  if (!NODE_TYPE_MAP[type] || !flowRef.value?.$el) {
    return
  }

  const bounds = flowRef.value.$el.getBoundingClientRect()
  const flowPosition = screenToFlowCoordinate({
    x: bounds.left + bounds.width / 2,
    y: bounds.top + bounds.height / 2,
  })
  const node = {
    id: createNodeId(),
    type: 'networkNode',
    position: {
      x: Math.round(flowPosition.x / gridSize) * gridSize,
      y: Math.round(flowPosition.y / gridSize) * gridSize,
    },
    data: { type, status: 'Unknown' },
  }
  nodes.value = [
    ...nodes.value,
    node,
  ]
  nextTick(() => {
    const nodeElement = flowRef.value?.$el.querySelector(`.vue-flow__node[data-id="${node.id}"]`)
    const addedNode = nodes.value.find(existingNode => existingNode.id === node.id)
    if (nodeElement && addedNode) {
      const { zoom } = getViewport()
      const nodeBounds = nodeElement.getBoundingClientRect()
      addedNode.position = {
        x: Math.round((flowPosition.x - nodeBounds.width / (2 * zoom)) / gridSize) * gridSize,
        y: Math.round((flowPosition.y - nodeBounds.height / (2 * zoom)) / gridSize) * gridSize,
      }
    }
    emit('history-change')
  })
}

const flowRef = ref(null)

defineExpose({ getExportElement, getViewport, setViewport, addNodeAtCenter })

function onDrop(event) {
  const type = event.dataTransfer?.getData('application/x-obk-node-type')
    || event.dataTransfer?.getData('application/vueflow')
  if (!type || !NODE_TYPE_MAP[type]) {
    return
  }

  const flowPosition = screenToFlowCoordinate({ x: event.clientX, y: event.clientY })
  const position = {
    x: Math.round(flowPosition.x / gridSize) * gridSize,
    y: Math.round(flowPosition.y / gridSize) * gridSize,
  }
  nodes.value = [
    ...nodes.value,
    {
      id: createNodeId(),
      type: 'networkNode',
      position,
      data: { type, status: 'Unknown' },
    },
  ]
  emit('history-change')
}

function onConnect(connection) {
  const reason = validateConnection(connection, edges.value)
  if (reason) {
    rejectedConnectionReason = null
    emit('toast', t(reason))
    return
  }

  rejectedConnectionReason = null
  addEdges([{
    ...connection,
    id: `edge-${nextEdgeId++}`,
    type: 'networkEdge',
    data: { edgeType: 'ethernet', animation: false },
  }])
  nextTick(() => emit('history-change'))
}

function onNodeDragStop() {
  nextTick(() => emit('history-change'))
}

function isConnectionValid(connection) {
  rejectedConnectionReason = validateConnection(
    connection,
    edges.value.filter(edge => edge.id !== connection.id),
  )
  return rejectedConnectionReason === null
}

function resetConnectionRejection() {
  rejectedConnectionReason = null
}

function onConnectEnd(event) {
  const endedOnHandle = event?.target instanceof Element
    && Boolean(event.target.closest('.vue-flow__handle'))
  if (endedOnHandle && rejectedConnectionReason) {
    emit('toast', t(rejectedConnectionReason))
  }
  rejectedConnectionReason = null
}

function onNodeClick({ node }) {
  emit('selection-change', { kind: 'node', id: node.id })
}

function onEdgeClick({ edge }) {
  emit('selection-change', { kind: 'edge', id: edge.id })
}

function clearSelection() {
  emit('selection-change', null)
}
</script>

<template>
  <div
    class="network-canvas min-h-0 w-full overflow-hidden bg-slate-50 dark:bg-slate-950"
    :class="props.isMobile || props.isTablet ? 'absolute inset-0' : 'relative'"
    dir="ltr"
    @dragover.prevent
    @drop.prevent="onDrop"
  >
    <VueFlow
      ref="flowRef"
      id="topology"
      v-model:nodes="nodes"
      v-model:edges="edges"
      class="topology-flow"
      :node-types="nodeTypes"
      :edge-types="edgeTypes"
      :snap-to-grid="true"
      :snap-grid="[gridSize, gridSize]"
      :min-zoom="0.15"
      :max-zoom="2.5"
      :delete-key-code="null"
      :is-valid-connection="isConnectionValid"
      @connect="onConnect"
      @connect-start="resetConnectionRejection"
      @connect-end="onConnectEnd"
      @node-click="onNodeClick"
      @edge-click="onEdgeClick"
      @pane-click="clearSelection"
      @node-drag-stop="onNodeDragStop"
    >
      <Background v-if="showGrid" :color="settings.theme === 'dark' ? '#64748b' : '#475569'" :gap="24" :size="2" variant="dots" />
      <Controls v-if="!props.isMobile" position="bottom-left" :show-zoom="true" :show-fit-view="true" :show-interactive="false">
        <template #control-zoom-in>
          <button class="vue-flow__controls-button" type="button" :aria-label="t('editor.zoomIn')" :title="t('editor.zoomIn')" @click="zoomIn">
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5v14m-7-7h14" stroke="currentColor" stroke-linecap="round" stroke-width="2" />
            </svg>
          </button>
        </template>
        <template #control-zoom-out>
          <button class="vue-flow__controls-button" type="button" :aria-label="t('editor.zoomOut')" :title="t('editor.zoomOut')" @click="zoomOut">
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12h14" stroke="currentColor" stroke-linecap="round" stroke-width="2" />
            </svg>
          </button>
        </template>
        <template #control-fit-view>
          <button class="vue-flow__controls-button" type="button" :aria-label="t('editor.fitView')" :title="t('editor.fitView')" @click="fitView()">
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3M8 8h8v8H8z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
            </svg>
          </button>
        </template>
      </Controls>
      <MiniMap
        v-if="props.showMiniMap"
        class="!border !border-slate-200 !bg-white/90 dark:!border-slate-700 dark:!bg-slate-900/90"
        :aria-label="t('editor.minimap')"
        :mask-color="settings.theme === 'dark' ? 'rgba(2, 6, 23, 0.6)' : 'rgba(148, 163, 184, 0.25)'"
        :node-color="settings.theme === 'dark' ? '#38bdf8' : '#0284c7'"
        pannable
        position="bottom-right"
        zoomable
      />
    </VueFlow>

    <div class="diagram-export-ignore absolute start-4 top-4 z-10" dir="ltr" data-export-ignore>
      <button
        class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/95 px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-white dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-200 dark:hover:bg-slate-800"
        type="button"
        :aria-pressed="showGrid"
        @click="showGrid = !showGrid"
      >
        <svg aria-hidden="true" class="size-4" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" stroke="currentColor" stroke-width="1.6" />
        </svg>
        {{ t(showGrid ? 'editor.hideGrid' : 'editor.showGrid') }}
      </button>
    </div>

    <div v-if="nodes.length === 0" class="pointer-events-none absolute inset-0 z-[1] grid place-items-center">
      <p class="max-w-xs rounded-xl bg-white/80 px-4 py-3 text-center text-sm text-slate-500 shadow-sm dark:bg-slate-900/80 dark:text-slate-400">
        {{ t('editor.canvasHint') }}
      </p>
    </div>
  </div>
</template>
