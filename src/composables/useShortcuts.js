import { computed, nextTick, onBeforeUnmount, onMounted } from 'vue'
import { useVueFlow } from '@vue-flow/core'
import { useClipboard } from './useClipboard.js'

function isEditableTarget(target) {
  return target instanceof Element
    && Boolean(target.closest('input, textarea, select, [contenteditable="true"]'))
}

export function useShortcuts({ onSelectionChange, onUndo, onRedo, onHistoryChange, onHelp } = {}) {
  const {
    getSelectedNodes,
    getSelectedEdges,
    removeNodes,
    removeEdges,
  } = useVueFlow('topology')
  const { copy, paste, canPaste } = useClipboard()
  const canCopy = computed(() => getSelectedNodes.value.length > 0)
  const canDelete = computed(() => getSelectedNodes.value.length > 0 || getSelectedEdges.value.length > 0)

  function deleteSelected() {
    const selectedNodes = getSelectedNodes.value
    const selectedEdges = getSelectedEdges.value
    if (selectedNodes.length === 0 && selectedEdges.length === 0) {
      return
    }

    if (selectedEdges.length > 0) {
      removeEdges(selectedEdges.map(edge => edge.id))
    }
    if (selectedNodes.length > 0) {
      removeNodes(selectedNodes.map(node => node.id), true)
    }
    onSelectionChange?.(null)
    nextTick(() => onHistoryChange?.())
  }

  function pasteSelected() {
    const pasted = paste()
    if (!pasted) {
      return null
    }

    onSelectionChange?.({ kind: 'node', id: pasted.nodes[0].id })
    nextTick(() => onHistoryChange?.())
    return pasted
  }

  function onKeydown(event) {
    if (event.defaultPrevented || event.isComposing || isEditableTarget(event.target)) {
      return
    }

    const key = event.key.toLowerCase()
    const hasModifier = event.ctrlKey || event.metaKey

    if ((key === '?' || key === '/' && event.shiftKey) && onHelp) {
      event.preventDefault()
      onHelp()
      return
    }

    if (key === 'delete' || key === 'backspace') {
      event.preventDefault()
      deleteSelected()
      return
    }

    if (!hasModifier) {
      return
    }

    if (key === 'c') {
      if (copy()) {
        event.preventDefault()
      }
      return
    }

    if (key === 'v') {
      const pasted = pasteSelected()
      if (pasted) {
        event.preventDefault()
      }
      return
    }

    if (key === 'z') {
      const action = event.shiftKey ? onRedo : onUndo
      if (action) {
        event.preventDefault()
        action()
      }
      return
    }

    if (key === 'y' && onRedo) {
      event.preventDefault()
      onRedo()
    }
  }

  onMounted(() => window.addEventListener('keydown', onKeydown))
  onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

  return {
    canCopy,
    canDelete,
    canPaste,
    copySelected: copy,
    pasteSelected,
    deleteSelected,
  }
}
