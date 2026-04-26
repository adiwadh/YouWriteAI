// pdfExport.js — Converts rendered canvases into a multi-page PDF

export async function exportToPDF(canvases, filename = 'handwritten-notes.pdf') {
  if (!canvases || canvases.length === 0) {
    console.warn('No canvases to export')
    return
  }

  // Dynamic import so jsPDF doesn't bloat initial bundle
  const { jsPDF } = await import('jspdf')

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  })

  const pageW = pdf.internal.pageSize.getWidth()
  const pageH = pdf.internal.pageSize.getHeight()

  canvases.forEach((canvas, i) => {
    if (!canvas) return
    if (i > 0) pdf.addPage()

    // High-quality JPEG
    const imgData = canvas.toDataURL('image/jpeg', 0.95)
    pdf.addImage(imgData, 'JPEG', 0, 0, pageW, pageH, undefined, 'FAST')
  })

  pdf.save(filename)
}
