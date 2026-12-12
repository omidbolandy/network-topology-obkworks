import { createDatedFilename, DiagramExportError } from './exportHelpers.js'
import { renderDiagramPNG } from './exportPNG.js'

const PAGE_MARGIN_MM = 10

export async function exportPDF(options) {
  const image = await renderDiagramPNG(options)
  let jsPDF
  try {
    ({ jsPDF } = await import('jspdf'))
  } catch (error) {
    throw new DiagramExportError({ cause: error })
  }

  const orientation = image.width >= image.height ? 'landscape' : 'portrait'
  try {
    const pdf = new jsPDF({ orientation, unit: 'mm', format: 'a4' })
    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()
    const availableWidth = pageWidth - PAGE_MARGIN_MM * 2
    const availableHeight = pageHeight - PAGE_MARGIN_MM * 2
    const scale = Math.min(availableWidth / image.width, availableHeight / image.height)
    const imageWidth = image.width * scale
    const imageHeight = image.height * scale

    pdf.addImage(
      image.dataUrl,
      'PNG',
      (pageWidth - imageWidth) / 2,
      (pageHeight - imageHeight) / 2,
      imageWidth,
      imageHeight,
    )
    pdf.save(createDatedFilename('pdf'))
  } catch (error) {
    throw new DiagramExportError({ cause: error })
  }
}
