// Toolbar.jsx — Settings + export

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { exportToPDF } from '../utils/pdfExport'
import { Download } from 'lucide-react'

const FONTS = [
  { value: 'Caveat',               label: 'Caveat — casual' },
  { value: 'Indie Flower',         label: 'Indie Flower — cute' },
  { value: 'Patrick Hand',         label: 'Patrick Hand — print' },
  { value: 'Kalam',                label: 'Kalam — neat' },
  { value: 'Architects Daughter',  label: "Architect's Daughter" },
]

const PAPERS = [
  { value: 'ruled',   emoji: '📓', label: 'Ruled'   },
  { value: 'grid',    emoji: '📐', label: 'Grid'    },
  { value: 'dotted',  emoji: '⚬',  label: 'Dotted'  },
  { value: 'blank',   emoji: '📄', label: 'Blank'   },
  { value: 'vintage', emoji: '📜', label: 'Vintage' },
]

const INK_PRESETS = [
  { value: '#1a237e', label: 'Navy'      },
  { value: '#212121', label: 'Black'     },
  { value: '#1b5e20', label: 'Green'     },
  { value: '#880e4f', label: 'Burgundy'  },
  { value: '#4a148c', label: 'Purple'    },
  { value: '#37474f', label: 'Charcoal'  },
  { value: '#bf360c', label: 'Rust'      },
]

export default function Toolbar({ settings, updateSettings, pageCanvasRefs, text }) {
  const [exporting, setExporting] = useState(false)

  async function handleExport() {
    setExporting(true)
    try {
      const canvases = (pageCanvasRefs.current || []).filter(Boolean)
      await exportToPDF(canvases)
    } catch (e) {
      console.error('Export failed', e)
    } finally {
      setExporting(false)
    }
  }

  return (
    <header className="toolbar">
      {/* Brand */}
      <Link to="/" className="brand">
        <span className="brand-icon">✍︎</span>
        <div>
          <div className="brand-name">YouWriteAI</div>
          <div className="brand-phase">AI-Powered Handwriting</div>
        </div>
      </Link>

      <div className="toolbar-divider" />

      {/* Font */}
      <div className="ctrl-group">
        <label className="ctrl-label">Handwriting</label>
        <select
          className="ctrl-select"
          value={settings.font}
          onChange={e => updateSettings({ font: e.target.value })}
        >
          {FONTS.map(f => (
            <option key={f.value} value={f.value}>{f.label}</option>
          ))}
        </select>
      </div>

      <div className="toolbar-divider" />

      {/* Paper type */}
      <div className="ctrl-group">
        <label className="ctrl-label">Paper</label>
        <div className="pill-row">
          {PAPERS.map(p => (
            <button
              key={p.value}
              className={`pill ${settings.paperType === p.value ? 'on' : ''}`}
              onClick={() => updateSettings({ paperType: p.value })}
              title={p.label}
            >
              {p.emoji} {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="toolbar-divider" />

      {/* Ink color */}
      <div className="ctrl-group">
        <label className="ctrl-label">Ink</label>
        <div className="swatch-row">
          {INK_PRESETS.map(c => (
            <button
              key={c.value}
              className={`swatch ${settings.inkColor === c.value ? 'on' : ''}`}
              style={{ background: c.value }}
              title={c.label}
              onClick={() => updateSettings({ inkColor: c.value })}
            />
          ))}
          <label className="swatch-custom" title="Custom color">
            <input
              type="color"
              value={settings.inkColor}
              onChange={e => updateSettings({ inkColor: e.target.value })}
            />
            <span style={{ background: settings.inkColor }} className="swatch-custom-preview" />
          </label>
        </div>
      </div>

      <div className="toolbar-divider" />

      {/* Sliders */}
      <div className="sliders-row">
        <div className="slider-item">
          <label>Size <strong>{settings.fontSize}px</strong></label>
          <input type="range" min="16" max="30" step="1"
            value={settings.fontSize}
            onChange={e => updateSettings({ fontSize: +e.target.value })} />
        </div>
        <div className="slider-item">
          <label>Jitter <strong>{settings.jitter.toFixed(1)}</strong></label>
          <input type="range" min="0" max="6" step="0.5"
            value={settings.jitter}
            onChange={e => updateSettings({ jitter: +e.target.value })} />
        </div>
        <div className="slider-item">
          <label>Fatigue <strong>{settings.fatigueAmount.toFixed(1)}</strong></label>
          <input type="range" min="0" max="2" step="0.1"
            value={settings.fatigueAmount}
            onChange={e => updateSettings({ fatigueAmount: +e.target.value })} />
        </div>
        <div className="slider-item">
          <label>Spacing <strong>{settings.lineHeight}px</strong></label>
          <input type="range" min="32" max="56" step="4"
            value={settings.lineHeight}
            onChange={e => updateSettings({ lineHeight: +e.target.value })} />
        </div>
      </div>

      {/* Export */}
      <button
        className={`export-btn ${exporting ? 'loading' : ''}`}
        onClick={handleExport}
        disabled={exporting}
      >
        {exporting ? (
          <><span className="spinner" /> Generating...</>
        ) : (
          <><Download size={16} /> Export PDF</>
        )}
      </button>
    </header>
  )
}
