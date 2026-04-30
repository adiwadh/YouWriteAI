// Preview.jsx — Renders handwriting to canvas pages

import { useEffect, useRef, useState } from 'react'
import { Eye } from 'lucide-react'
import { renderPage, CANVAS_W, CANVAS_H } from '../utils/renderer'

export default function Preview({ text, settings, pageCanvasRefs }) {
  const [totalPages, setTotalPages] = useState(1)
  const [rendering, setRendering] = useState(false)
  const canvasRefs = useRef([])
  const renderToken = useRef(0)

  // Step 1: compute page count whenever text/settings change
  useEffect(() => {
    let cancelled = false
    const token = ++renderToken.current

    async function calcPages() {
      await document.fonts.load(`${settings.fontSize}px '${settings.font}'`)
      if (cancelled || token !== renderToken.current) return

      const tmp = document.createElement('canvas')
      tmp.width = CANVAS_W
      tmp.height = CANVAS_H
      const { totalPages: tp } = renderPage(tmp, text, settings, 0)
      if (!cancelled) setTotalPages(tp)
    }

    calcPages()
    return () => { cancelled = true }
  }, [text, settings])

  // Step 2: render each canvas after page count (and canvases) are ready
  useEffect(() => {
    let cancelled = false
    const token = ++renderToken.current

    async function renderAll() {
      setRendering(true)
      await document.fonts.load(`${settings.fontSize}px '${settings.font}'`)
      if (cancelled || token !== renderToken.current) return

      // Small delay to let React paint the new canvas elements
      await new Promise(r => setTimeout(r, 0))

      for (let p = 0; p < totalPages; p++) {
        const canvas = canvasRefs.current[p]
        if (!canvas || cancelled) continue
        canvas.width = CANVAS_W
        canvas.height = CANVAS_H
        renderPage(canvas, text, settings, p)
        if (pageCanvasRefs) pageCanvasRefs.current[p] = canvas
      }

      if (!cancelled) setRendering(false)
    }

    renderAll()
    return () => { cancelled = true }
  }, [totalPages, text, settings])

  return (
    <div className="preview-wrap">
      <div className="preview-header">
        <span className="preview-label">
          <Eye size={14} />
          <span>Preview</span>
        </span>
        <span className="preview-status">
          {rendering ? (
            <>
              <span className="status-dot rendering" />
              <span>Rendering...</span>
            </>
          ) : (
            <>
              <span className="status-dot ready" />
              <span>{totalPages} {totalPages === 1 ? 'page' : 'pages'}</span>
            </>
          )}
        </span>
      </div>

      <div className="preview-scroll">
        <div className="preview-pages">
          {Array.from({ length: totalPages }, (_, i) => (
            <div key={i} className="page-wrapper">
              <div className="page-chip">pg {i + 1} / {totalPages}</div>
              <canvas
                ref={el => { canvasRefs.current[i] = el }}
                className="paper-canvas"
                width={CANVAS_W}
                height={CANVAS_H}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
