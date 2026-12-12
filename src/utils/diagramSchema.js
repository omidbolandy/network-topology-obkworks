import { EDGE_TYPE_MAP } from './edgeTypes.js'
import { NODE_TYPE_MAP } from './nodeTypes.js'

const NODE_STATUSES = ['Up', 'Down', 'Degraded', 'Unknown']

export function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function hasOptionalStrings(value, fields) {
  return fields.every(field => value[field] === undefined || typeof value[field] === 'string')
}

export function isValidDiagramSnapshot(snapshot) {
  if (!isRecord(snapshot) || !Array.isArray(snapshot.nodes) || !Array.isArray(snapshot.edges)) {
    return false
  }

  const nodeIds = new Set()
  for (const node of snapshot.nodes) {
    if (
      !isRecord(node)
      || typeof node.id !== 'string'
      || !node.id
      || nodeIds.has(node.id)
      || node.type !== 'networkNode'
      || !isRecord(node.position)
      || !Number.isFinite(node.position.x)
      || !Number.isFinite(node.position.y)
      || !isRecord(node.data)
      || !NODE_TYPE_MAP[node.data.type]
      || !hasOptionalStrings(node.data, ['label', 'ipAddress', 'description', 'color'])
      || (node.data.status !== undefined && !NODE_STATUSES.includes(node.data.status))
    ) {
      return false
    }
    nodeIds.add(node.id)
  }

  const edgeIds = new Set()
  for (const edge of snapshot.edges) {
    if (
      !isRecord(edge)
      || typeof edge.id !== 'string'
      || !edge.id
      || edgeIds.has(edge.id)
      || edge.type !== 'networkEdge'
      || !nodeIds.has(edge.source)
      || !nodeIds.has(edge.target)
      || !isRecord(edge.data)
      || !EDGE_TYPE_MAP[edge.data.edgeType]
      || !hasOptionalStrings(edge.data, ['color', 'bandwidthLabel'])
      || (edge.data.bandwidthLabel !== undefined && edge.data.bandwidthLabel.length > 20)
      || (edge.data.animation !== undefined && typeof edge.data.animation !== 'boolean')
    ) {
      return false
    }
    edgeIds.add(edge.id)
  }

  return true
}

export function isValidViewport(viewport) {
  return isRecord(viewport)
    && Number.isFinite(viewport.x)
    && Number.isFinite(viewport.y)
    && Number.isFinite(viewport.zoom)
    && viewport.zoom > 0
}
