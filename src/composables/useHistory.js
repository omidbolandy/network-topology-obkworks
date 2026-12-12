import { onBeforeUnmount, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useDiagramStore } from '../stores/diagramStore.js'

export function useHistory({ debounceMs = 350 } = {}) {
  const diagram = useDiagramStore()
  const { canUndo, canRedo } = storeToRefs(diagram)
  const hasPendingChanges = ref(false)
  let debounceTimer

  function cancelDebounce() {
    window.clearTimeout(debounceTimer)
    debounceTimer = undefined
    hasPendingChanges.value = false
  }

  function record() {
    cancelDebounce()
    return diagram.recordHistory()
  }

  function recordDebounced() {
    window.clearTimeout(debounceTimer)
    hasPendingChanges.value = true
    debounceTimer = window.setTimeout(() => {
      debounceTimer = undefined
      hasPendingChanges.value = false
      diagram.recordHistory()
    }, debounceMs)
  }

  function flushPendingChanges() {
    if (!hasPendingChanges.value) {
      return false
    }

    cancelDebounce()
    return diagram.recordHistory()
  }

  function undo() {
    flushPendingChanges()
    return diagram.undo()
  }

  function redo() {
    flushPendingChanges()
    return diagram.redo()
  }

  function clearHistory() {
    cancelDebounce()
    diagram.clearHistory()
  }

  onBeforeUnmount(flushPendingChanges)

  return {
    canUndo,
    canRedo,
    hasPendingChanges,
    record,
    recordDebounced,
    undo,
    redo,
    clearHistory,
  }
}
