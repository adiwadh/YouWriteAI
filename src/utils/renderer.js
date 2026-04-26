// renderer.js — Handwriting engine with seeded per-character jitter

export const CANVAS_W = 794   // A4 at 96dpi
export const CANVAS_H = 1122

const MARGIN_LEFT = 88
const MARGIN_RIGHT = 60
const MARGIN_TOP = 92
const MARGIN_BOTTOM = 70

// ─── Seeded deterministic random (no Math.random, so renders are stable) ────
function sr(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

// ─── Word-wrap text into display lines ──────────────────────────────────────
export function wrapLines(ctx, text, maxWidth) {
  const paragraphs = text.split('\n')
  const lines = []

  for (const para of paragraphs) {
    if (para.trim() === '') {
      lines.push({ text: '', isEmpty: true })
      continue
    }

    const words = para.split(' ')
    let cur = ''

    for (const word of words) {
      const test = cur ? `${cur} ${word}` : word
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push({ text: cur, isEmpty: false })
        cur = word
      } else {
        cur = test
      }
    }
    if (cur) lines.push({ text: cur, isEmpty: false })
  }

  return lines
}

// ─── Draw paper background ───────────────────────────────────────────────────
export function drawPaper(ctx, paperType, lineHeight) {
  const W = CANVAS_W, H = CANVAS_H

  // Base
  const bg = paperType === 'vintage' ? '#fef9e7' : '#ffffff'
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  if (paperType === 'ruled' || paperType === 'vintage') {
    // Ruled lines
    const lineColor = paperType === 'vintage' ? '#d6c8a0' : '#c5d5f5'
    ctx.strokeStyle = lineColor
    ctx.lineWidth = 0.65
    for (let y = MARGIN_TOP; y < H - MARGIN_BOTTOM + 10; y += lineHeight) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(W, y)
      ctx.stroke()
    }
    // Red margin line
    const marginLineColor = paperType === 'vintage' ? '#c9a87a' : '#f5a0a0'
    ctx.strokeStyle = marginLineColor
    ctx.lineWidth = 1.1
    ctx.beginPath()
    ctx.moveTo(72, 0)
    ctx.lineTo(72, H)
    ctx.stroke()

    // Hole punches
    ctx.fillStyle = paperType === 'vintage' ? '#efe5c8' : '#ebebeb'
    ctx.strokeStyle = '#d0d0d0'
    ctx.lineWidth = 0.5
    for (const hy of [H * 0.18, H * 0.50, H * 0.82]) {
      ctx.beginPath()
      ctx.arc(22, hy, 12, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    }

  } else if (paperType === 'grid') {
    const minor = lineHeight / 2
    ctx.strokeStyle = '#dce9fc'
    ctx.lineWidth = 0.4
    for (let x = 0; x < W; x += minor) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
    }
    for (let y = 0; y < H; y += minor) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
    }
    ctx.strokeStyle = '#b8ccf0'
    ctx.lineWidth = 0.7
    for (let x = 0; x < W; x += minor * 5) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
    }
    for (let y = 0; y < H; y += minor * 5) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
    }

  } else if (paperType === 'dotted') {
    ctx.fillStyle = '#aabcd0'
    const sp = lineHeight / 2
    for (let x = sp; x < W; x += sp) {
      for (let y = sp; y < H; y += sp) {
        ctx.beginPath()
        ctx.arc(x, y, 1.1, 0, Math.PI * 2)
        ctx.fill()
      }
    }

  } else if (paperType === 'blank') {
    // Subtle cream texture via a thin vignette
    const grad = ctx.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, H * 0.85)
    grad.addColorStop(0, 'rgba(255,255,255,0)')
    grad.addColorStop(1, 'rgba(220,210,190,0.18)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, W, H)
  }
}

// ─── Main render function ────────────────────────────────────────────────────
export function renderPage(canvas, text, settings, pageIndex = 0) {
  const ctx = canvas.getContext('2d')
  const { font, fontSize, inkColor, paperType, lineHeight, jitter, fatigueAmount } = settings

  const maxWidth = CANVAS_W - MARGIN_LEFT - MARGIN_RIGHT

  ctx.font = `${fontSize}px '${font}'`
  ctx.textBaseline = 'alphabetic'

  // Draw paper
  drawPaper(ctx, paperType, lineHeight)

  // Wrap text
  const allLines = wrapLines(ctx, text, maxWidth)

  // Pagination
  const usable = CANVAS_H - MARGIN_TOP - MARGIN_BOTTOM
  const linesPerPage = Math.max(1, Math.floor(usable / lineHeight))
  const totalPages = Math.max(1, Math.ceil(allLines.length / linesPerPage))
  const start = pageIndex * linesPerPage
  const pageLines = allLines.slice(start, start + linesPerPage)

  // Compute global char offset for stable seeding across pages
  let globalCharOffset = 0
  for (let l = 0; l < start; l++) {
    globalCharOffset += (allLines[l]?.text?.length ?? 0) + 1
  }

  // Render characters
  ctx.fillStyle = inkColor

  pageLines.forEach((lineObj, li) => {
    const gLine = start + li
    const y = MARGIN_TOP + li * lineHeight

    if (lineObj.isEmpty) {
      globalCharOffset += 1
      return
    }

    const line = lineObj.text

    // Per-line subtle tilt and baseline wobble (fatigue)
    const lineWobble = (sr(gLine * 777) - 0.5) * fatigueAmount * 2.5
    const lineTilt   = (sr(gLine * 333 + 1) - 0.5) * 0.0018

    let x = MARGIN_LEFT

    for (let ci = 0; ci < line.length; ci++) {
      const ch = line[ci]
      const seed = globalCharOffset + ci

      // Per-character transforms
      const dx     = (sr(seed)           - 0.5) * jitter * 2.2
      const dy     = (sr(seed + 10000)   - 0.5) * jitter * 0.9 + lineWobble
      const angle  = (sr(seed + 20000)   - 0.5) * (Math.PI / 85)
      const scaleX = 0.97 + sr(seed + 30000) * 0.065
      const scaleY = 0.98 + (sr(seed + 40000) - 0.5) * 0.04

      // Fatigue: tilt accumulates across the line
      const tiltDrift = lineTilt * (x - MARGIN_LEFT)

      ctx.save()
      ctx.translate(x + dx, y + dy + tiltDrift)
      ctx.rotate(angle)
      ctx.scale(scaleX, scaleY)
      ctx.fillText(ch, 0, 0)
      ctx.restore()

      const cw = ctx.measureText(ch).width
      const spacingVar = (sr(seed + 50000) - 0.5) * 1.4
      x += cw * scaleX + spacingVar
    }

    globalCharOffset += line.length + 1
  })

  return { totalPages, linesPerPage, totalLines: allLines.length }
}
