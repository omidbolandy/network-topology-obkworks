import { createDatedFilename, downloadBlob } from './exportHelpers.js'
import { isRecord, isValidDiagramSnapshot, isValidViewport } from './diagramSchema.js'

const NODE_RUNTIME_FIELDS = ['computedPosition', 'handleBounds', 'dimensions', 'isParent', 'selected', 'resizing', 'dragging', 'events']
const EDGE_RUNTIME_FIELDS = ['sourceNode', 'targetNode', 'selected', 'events']

export class DiagramImportError extends Error {
  constructor(code, options) {
    super(code, options)
    this.name = 'DiagramImportError'
    this.code = code
  }
}

function cleanElement(element, runtimeFields) {
  const copy = { ...element }
  for (const field of runtimeFields) {
    delete copy[field]
  }
  return JSON.parse(JSON.stringify(copy))
}

export function createDiagramJSON({ nodes, edges, viewport }) {
  return {
    version: 1,
    nodes: nodes.map(node => cleanElement(node, NODE_RUNTIME_FIELDS)),
    edges: edges.map(edge => cleanElement(edge, EDGE_RUNTIME_FIELDS)),
    viewport: { x: viewport.x, y: viewport.y, zoom: viewport.zoom },
  }
}

export function exportJSON(diagram) {
  const payload = createDiagramJSON(diagram)
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  downloadBlob(blob, createDatedFilename('json'))
  return payload
}

export async function importJSON(file) {
  let text
  try {
    text = await file.text()
  } catch (error) {
    throw new DiagramImportError('readError', { cause: error })
  }

  let parsed
  try {
    parsed = JSON.parse(text)
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new DiagramImportError('invalidJson', { cause: error })
    }
    throw error
  }

  if (!isRecord(parsed)) {
    throw new DiagramImportError('invalidStructure')
  }
  if (parsed.version !== 1) {
    throw new DiagramImportError('unsupportedVersion')
  }
  if (
    !isValidDiagramSnapshot({ nodes: parsed.nodes, edges: parsed.edges })
    || !isValidViewport(parsed.viewport)
  ) {
    throw new DiagramImportError('invalidStructure')
  }

  return {
    nodes: parsed.nodes,
    edges: parsed.edges,
    viewport: parsed.viewport,
  }
}
