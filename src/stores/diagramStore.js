import { defineStore } from 'pinia'
import { computed, ref, toRaw, watch } from 'vue'
import { isRecord, isValidDiagramSnapshot } from '../utils/diagramSchema.js'

export const MAX_HISTORY = 50
export const DIAGRAM_STORAGE_KEY = 'topo_diagram_v1'
const AUTOSAVE_DELAY = 500

const NODE_RUNTIME_FIELDS = ['computedPosition', 'handleBounds', 'dimensions', 'isParent', 'selected', 'resizing', 'dragging', 'events']
const EDGE_RUNTIME_FIELDS = ['sourceNode', 'targetNode', 'selected', 'events']
function snapshotElement(element, runtimeFields) {
  const copy = { ...toRaw(element) }
  for (const field of runtimeFields) {
    delete copy[field]
  }
  return JSON.parse(JSON.stringify(copy))
}

function cloneSnapshot(snapshot) {
  return JSON.parse(JSON.stringify(snapshot))
}

function isValidSavedDiagram(value) {
  return isRecord(value)
    && value.version === 1
    && isValidDiagramSnapshot({ nodes: value.nodes, edges: value.edges })
    && Array.isArray(value.historySnapshots)
    && value.historySnapshots.length > 0
    && value.historySnapshots.length <= MAX_HISTORY
    && Number.isInteger(value.historyIndex)
    && value.historyIndex >= 0
    && value.historyIndex < value.historySnapshots.length
    && value.historySnapshots.every(isValidDiagramSnapshot)
}

export const useDiagramStore = defineStore('diagram', () => {
  const nodes = ref([])
  const edges = ref([])
  const historySnapshots = ref([])
  const historyIndex = ref(0)
  const savedDiagram = ref(null)
  const isInitialized = ref(false)
  const storageLoadError = ref(false)
  const storageSaveError = ref(false)
  const canUndo = computed(() => historyIndex.value > 0)
  const canRedo = computed(() => historyIndex.value < historySnapshots.value.length - 1)
  const hasSavedDiagram = computed(() => savedDiagram.value !== null)
  const hasDiagramContent = computed(() => nodes.value.length > 0 || edges.value.length > 0)

  function createSnapshot() {
    return {
      nodes: nodes.value.map(node => snapshotElement(node, NODE_RUNTIME_FIELDS)),
      edges: edges.value.map(edge => snapshotElement(edge, EDGE_RUNTIME_FIELDS)),
    }
  }

  function restoreSnapshot(snapshot) {
    const restored = cloneSnapshot(snapshot)
    nodes.value = restored.nodes
    edges.value = restored.edges
  }

  function recordHistory() {
    const snapshot = createSnapshot()
    const currentSnapshot = historySnapshots.value[historyIndex.value]
    if (currentSnapshot && JSON.stringify(currentSnapshot) === JSON.stringify(snapshot)) {
      return false
    }

    historySnapshots.value = historySnapshots.value.slice(0, historyIndex.value + 1)
    historySnapshots.value.push(snapshot)
    if (historySnapshots.value.length > MAX_HISTORY) {
      historySnapshots.value.shift()
    }
    historyIndex.value = historySnapshots.value.length - 1
    return true
  }

  function undo() {
    if (!canUndo.value) {
      return false
    }

    historyIndex.value -= 1
    restoreSnapshot(historySnapshots.value[historyIndex.value])
    return true
  }

  function redo() {
    if (!canRedo.value) {
      return false
    }

    historyIndex.value += 1
    restoreSnapshot(historySnapshots.value[historyIndex.value])
    return true
  }

  function clearHistory() {
    historySnapshots.value = [createSnapshot()]
    historyIndex.value = 0
  }

  function loadSavedDiagram() {
    if (!savedDiagram.value) {
      return false
    }

    const saved = cloneSnapshot(savedDiagram.value)
    nodes.value = saved.nodes
    edges.value = saved.edges
    historySnapshots.value = saved.historySnapshots
    historyIndex.value = saved.historyIndex
    isInitialized.value = true
    return true
  }

  function loadDiagram(diagram) {
    const snapshot = {
      nodes: diagram.nodes.map(node => snapshotElement(node, NODE_RUNTIME_FIELDS)),
      edges: diagram.edges.map(edge => snapshotElement(edge, EDGE_RUNTIME_FIELDS)),
    }
    if (!isValidDiagramSnapshot(snapshot)) {
      throw new Error('Cannot load an invalid diagram')
    }

    nodes.value = snapshot.nodes
    edges.value = snapshot.edges
    clearHistory()
    isInitialized.value = true
  }

  function loadBlank() {
    loadDiagram({ nodes: [], edges: [] })
  }

  function readSavedDiagram() {
    if (typeof window === 'undefined') {
      return
    }

    let raw
    try {
      raw = window.localStorage.getItem(DIAGRAM_STORAGE_KEY)
    } catch (error) {
      if (error instanceof DOMException) {
        storageLoadError.value = true
        return
      }
      throw error
    }

    if (raw === null) {
      return
    }

    let parsed
    try {
      parsed = JSON.parse(raw)
    } catch (error) {
      if (error instanceof SyntaxError) {
        storageLoadError.value = true
        return
      }
      throw error
    }

    if (!isValidSavedDiagram(parsed)) {
      storageLoadError.value = true
      return
    }

    savedDiagram.value = parsed
  }

  let saveTimer

  function saveToStorage() {
    const diagram = createSnapshot()
    const payload = {
      version: 1,
      ...diagram,
      historySnapshots: cloneSnapshot(historySnapshots.value),
      historyIndex: historyIndex.value,
    }

    try {
      window.localStorage.setItem(DIAGRAM_STORAGE_KEY, JSON.stringify(payload))
      storageSaveError.value = false
      storageLoadError.value = false
    } catch (error) {
      if (error instanceof DOMException) {
        storageSaveError.value = true
        return
      }
      throw error
    }
  }

  watch(
    [nodes, edges, historySnapshots, historyIndex, isInitialized],
    () => {
      if (!isInitialized.value || typeof window === 'undefined') {
        return
      }

      window.clearTimeout(saveTimer)
      saveTimer = window.setTimeout(saveToStorage, AUTOSAVE_DELAY)
    },
    { deep: true },
  )

  readSavedDiagram()
  historySnapshots.value = [createSnapshot()]

  return {
    nodes,
    edges,
    historySnapshots,
    historyIndex,
    canUndo,
    canRedo,
    hasSavedDiagram,
    hasDiagramContent,
    isInitialized,
    storageLoadError,
    storageSaveError,
    recordHistory,
    undo,
    redo,
    clearHistory,
    loadSavedDiagram,
    loadDiagram,
    loadBlank,
  }
})
