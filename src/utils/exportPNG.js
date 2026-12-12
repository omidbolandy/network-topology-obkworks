import { createDatedFilename, DiagramExportError, downloadBlob } from './exportHelpers.js'

const EXPORT_PADDING = 60

function getDiagramBounds(flowElement, viewport) {
  const flowRect = flowElement.getBoundingClientRect()
  const graphElements = [...flowElement.querySelectorAll(
    '.vue-flow__node, .vue-flow__edge-path, .vue-flow__edge-text',
  )]
  const nodeRects = graphElements.map(node => node.getBoundingClientRect())

  if (nodeRects.length === 0) {
    throw new Error('Cannot export an empty diagram as an image')
  }

  const bounds = nodeRects.reduce((current, rect) => {
    const left = (rect.left - flowRect.left - viewport.x) / viewport.zoom
    const top = (rect.top - flowRect.top - viewport.y) / viewport.zoom
    const right = (rect.right - flowRect.left - viewport.x) / viewport.zoom
    const bottom = (rect.bottom - flowRect.top - viewport.y) / viewport.zoom

    return {
      left: Math.min(current.left, left),
      top: Math.min(current.top, top),
      right: Math.max(current.right, right),
      bottom: Math.max(current.bottom, bottom),
    }
  }, {
    left: Number.POSITIVE_INFINITY,
    top: Number.POSITIVE_INFINITY,
    right: Number.NEGATIVE_INFINITY,
    bottom: Number.NEGATIVE_INFINITY,
  })

  if (
    !Number.isFinite(bounds.left)
    || !Number.isFinite(bounds.top)
    || !Number.isFinite(bounds.right)
    || !Number.isFinite(bounds.bottom)
    || bounds.right <= bounds.left
    || bounds.bottom <= bounds.top
  ) {
    throw new Error('Cannot determine the diagram bounds')
  }

  return {
    x: bounds.left,
    y: bounds.top,
    width: bounds.right - bounds.left,
    height: bounds.bottom - bounds.top,
  }
}

export async function renderDiagramPNG({ element, theme, getViewport }) {
  if (!(element instanceof HTMLElement)) {
    throw new DiagramExportError()
  }

  const flowElement = element.matches('.vue-flow') ? element : element.querySelector('.vue-flow')
  const viewportElement = flowElement?.querySelector('.vue-flow__viewport')
  if (!flowElement || !viewportElement) {
    throw new DiagramExportError()
  }

  let toPng
  let getFontEmbedCSS
  try {
    ({ toPng, getFontEmbedCSS } = await import('html-to-image'))
  } catch (error) {
    throw new DiagramExportError({ cause: error })
  }

  let bounds
  try {
    bounds = getDiagramBounds(flowElement, getViewport())
  } catch (error) {
    throw new DiagramExportError({ cause: error })
  }
  const width = Math.ceil(bounds.width + EXPORT_PADDING * 2)
  const height = Math.ceil(bounds.height + EXPORT_PADDING * 2)
  const backgroundColor = theme === 'dark' ? '#020617' : '#f8fafc'

  try {
    await document.fonts.load('14px Vazirmatn')
    await document.fonts.ready

    const fontEmbedCSS = await getFontEmbedCSS(viewportElement)
    const dataUrl = await toPng(viewportElement, {
      backgroundColor,
      cacheBust: true,
      filter: node => {
        const classes = node instanceof Element ? node.classList : null
        return !classes?.contains('vue-flow__controls')
          && !classes?.contains('vue-flow__minimap')
          && !classes?.contains('vue-flow__background')
          && !(node instanceof Element && node.hasAttribute('data-export-ignore'))
      },
      fontEmbedCSS,
      height,
      pixelRatio: 2,
      style: {
        backgroundColor,
        fontFamily: 'Vazirmatn, sans-serif',
        height: `${height}px`,
        overflow: 'visible',
        transform: `translate(${EXPORT_PADDING - bounds.x}px, ${EXPORT_PADDING - bounds.y}px) scale(1)`,
        transformOrigin: '0 0',
        width: `${width}px`,
      },
      width,
    })

    return { dataUrl, width, height, aspectRatio: width / height }
  } catch (error) {
    if (error instanceof DiagramExportError) {
      throw error
    }
    throw new DiagramExportError({ cause: error })
  }
}

export async function exportPNG(options) {
  const image = await renderDiagramPNG(options)
  try {
    const response = await fetch(image.dataUrl)
    const blob = await response.blob()
    downloadBlob(blob, createDatedFilename('png'))
  } catch (error) {
    throw new DiagramExportError({ cause: error })
  }
  return image
}
