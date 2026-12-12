export function validateConnection(connection, edges) {
  if (!connection?.source || !connection?.target) {
    return null
  }

  if (connection.source === connection.target) {
    return 'connections.selfLoop'
  }

  const duplicate = edges.some(edge =>
    edge.source === connection.source && edge.target === connection.target,
  )

  return duplicate ? 'connections.duplicate' : null
}
