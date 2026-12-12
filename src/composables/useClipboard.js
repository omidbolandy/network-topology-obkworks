import { ref, toRaw } from 'vue'
import { useVueFlow } from '@vue-flow/core'

const NODE_FIELDS = [
  'type',
  'position',
  'data',
  'style',
  'class',
  'hidden',
  'draggable',
  'selectable',
  'connectable',
  'focusable',
  'extent',
  'parentNode',
  'expandParent',
  'origin',
  'zIndex',
  'ariaLabel',
  'domAttributes',
  'sourcePosition',
  'targetPosition',
  'width',
  'height',
]

const EDGE_FIELDS = [
  'type',
  'source',
  'target',
  'sourceHandle',
  'targetHandle',
  'data',
  'label',
  'style',
  'class',
  'animated',
  'markerStart',
  'markerEnd',
  'selectable',
  'focusable',
  'updatable',
  'interactionWidth',
  'labelStyle',
  'labelShowBg',
  'labelBgStyle',
  'labelBgPadding',
  'labelBgBorderRadius',
]

let idSequence = 0

function cloneValue(value) {
  return structuredClone(toRaw(value))
}

function cloneFields(element, fields) {
  const clone = { id: element.id }

  for (const field of fields) {
    if (element[field] !== undefined) {
      clone[field] = cloneValue(element[field])
    }
  }

  return clone
}

function createUniqueId(prefix, usedIds) {
  let id

  do {
    id = `${prefix}-${Date.now().toString(36)}-${idSequence++}`
  } while (usedIds.has(id))

  usedIds.add(id)
  return id
}

export function useClipboard() {
  const {
    addNodes,
    addEdges,
    addSelectedNodes,
    addSelectedEdges,
    removeSelectedElements,
    findNode,
    findEdge,
    getNodes,
    getEdges,
    getSelectedNodes,
  } = useVueFlow('topology')

  let clipboard = null
  let pasteCount = 0
  const canPaste = ref(false)

  function copy() {
    const selectedNodes = getSelectedNodes.value
    if (selectedNodes.length === 0) {
      return false
    }

    const selectedIds = new Set(selectedNodes.map(node => node.id))
    clipboard = {
      nodes: selectedNodes.map(node => cloneFields(node, NODE_FIELDS)),
      edges: getEdges.value
        .filter(edge => selectedIds.has(edge.source) && selectedIds.has(edge.target))
        .map(edge => cloneFields(edge, EDGE_FIELDS)),
    }
    pasteCount = 0
    canPaste.value = true
    return true
  }

  function paste() {
    if (!clipboard?.nodes.length) {
      return null
    }

    const usedNodeIds = new Set(getNodes.value.map(node => node.id))
    const usedEdgeIds = new Set(getEdges.value.map(edge => edge.id))
    const nodeIdMap = new Map()
    const offset = 30 * (pasteCount + 1)
    const pastedNodes = clipboard.nodes.map(node => {
      const id = createUniqueId('node-copy', usedNodeIds)
      nodeIdMap.set(node.id, id)
      return {
        ...cloneValue(node),
        id,
        position: {
          x: node.position.x + offset,
          y: node.position.y + offset,
        },
      }
    })
    const pastedEdges = clipboard.edges.map(edge => ({
      ...cloneValue(edge),
      id: createUniqueId('edge-copy', usedEdgeIds),
      source: nodeIdMap.get(edge.source),
      target: nodeIdMap.get(edge.target),
    }))

    removeSelectedElements()
    addNodes(pastedNodes)
    if (pastedEdges.length > 0) {
      addEdges(pastedEdges)
    }

    const newNodes = pastedNodes.map(node => findNode(node.id)).filter(Boolean)
    const newEdges = pastedEdges.map(edge => findEdge(edge.id)).filter(Boolean)
    addSelectedNodes(newNodes)
    if (newEdges.length > 0) {
      addSelectedEdges(newEdges)
    }

    pasteCount += 1
    return { nodes: newNodes, edges: newEdges }
  }

  return { copy, paste, canPaste }
}
