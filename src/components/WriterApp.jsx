// WriterApp.jsx — Main handwriting application with cleaner layout

import { useState, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Download, Settings, ChevronLeft, ChevronRight, Home, PenLine, Eye, Type, Palette, FileText, SlidersHorizontal } from 'lucide-react'
import Preview from './Preview'
import { exportToPDF } from '../utils/pdfExport'

const FONTS = [
  { value: 'Caveat', label: 'Caveat', style: 'Casual' },
  { value: 'Indie Flower', label: 'Indie Flower', style: 'Cute' },
  { value: 'Patrick Hand', label: 'Patrick Hand', style: 'Print' },
  { value: 'Kalam', label: 'Kalam', style: 'Neat' },
  { value: 'Architects Daughter', label: 'Architects Daughter', style: 'Sketchy' },
]

const PAPERS = [
  { value: 'ruled', label: 'Ruled' },
  { value: 'grid', label: 'Grid' },
  { value: 'dotted', label: 'Dotted' },
  { value: 'blank', label: 'Blank' },
  { value: 'vintage', label: 'Vintage' },
]

const INK_COLORS = [
  { value: '#1a237e', label: 'Navy' },
  { value: '#212121', label: 'Black' },
  { value: '#1b5e20', label: 'Green' },
  { value: '#880e4f', label: 'Burgundy' },
  { value: '#4a148c', label: 'Purple' },
  { value: '#37474f', label: 'Charcoal' },
  { value: '#bf360c', label: 'Rust' },
]

const SAMPLE = `Chapter 4 — The Nervous System

The nervous system is the body's command centre, responsible for coordinating actions and transmitting signals between different parts of the body.

Major divisions:
1. Central Nervous System (CNS) — brain and spinal cord
2. Peripheral Nervous System (PNS) — all other nerves

Neurons are the basic units of the nervous system. Each neuron consists of:
• Cell body (soma) — contains the nucleus
• Dendrites — receive incoming signals
• Axon — transmits signals away from the cell body

*Remember to revise the diagram of a motor neuron for Thursday's practical.*`

export default function WriterApp() {
  const [text, setText] = useState(SAMPLE)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [exporting, setExporting] = useState(false)
  const [settings, setSettings] = useState({
    font: 'Caveat',
    fontSize: 22,
    inkColor: '#1a237e',
    paperType: 'ruled',
    lineHeight: 40,
    jitter: 2.5,
    fatigueAmount: 0.4,
  })

  const pageCanvasRefs = useRef([])

  const updateSettings = useCallback((patch) => {
    setSettings(prev => ({ ...prev, ...patch }))
  }, [])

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

  const words = text.trim() ? text.trim().split(/\s+/).length : 0

  return (
    <div className="writer-app">
      {/* Header */}
      <header className="writer-header">
        <div className="writer-header-left">
          <Link to="/" className="writer-home-btn" title="Back to Home">
            <Home size={18} />
          </Link>
          <div className="writer-brand">
            <span className="writer-brand-icon">✍︎</span>
            <span className="writer-brand-name">YouWriteAI</span>
          </div>
        </div>
        
        <div className="writer-header-center">
          <span className="writer-stats">{words} words</span>
        </div>

        <div className="writer-header-right">
          <button 
            className="writer-settings-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Settings size={18} />
            <span>Settings</span>
            {sidebarOpen ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
          <button
            className={`writer-export-btn ${exporting ? 'loading' : ''}`}
            onClick={handleExport}
            disabled={exporting}
          >
            {exporting ? (
              <><span className="spinner" /> Exporting...</>
            ) : (
              <><Download size={16} /> Export PDF</>
            )}
          </button>
        </div>
      </header>

      {/* Main workspace */}
      <div className="writer-workspace">
        {/* Editor */}
        <div className="writer-editor">
          <div className="editor-header">
            <PenLine size={16} />
            <span>Type or paste your text</span>
          </div>
          <textarea
            className="editor-textarea"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Start writing here..."
            spellCheck={false}
          />
        </div>

        {/* Preview */}
        <div className="writer-preview">
          <Preview
            text={text}
            settings={settings}
            pageCanvasRefs={pageCanvasRefs}
          />
        </div>

        {/* Settings Sidebar */}
        <aside className={`writer-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-content">
            {/* Font Selection */}
            <div className="sidebar-section">
              <div className="sidebar-section-header">
                <Type size={16} />
                <span>Font Style</span>
              </div>
              <div className="font-grid">
                {FONTS.map(f => (
                  <button
                    key={f.value}
                    className={`font-option ${settings.font === f.value ? 'active' : ''}`}
                    onClick={() => updateSettings({ font: f.value })}
                    style={{ fontFamily: f.value }}
                  >
                    <span className="font-preview">Aa</span>
                    <span className="font-name">{f.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Paper Style */}
            <div className="sidebar-section">
              <div className="sidebar-section-header">
                <FileText size={16} />
                <span>Paper Style</span>
              </div>
              <div className="paper-options">
                {PAPERS.map(p => (
                  <button
                    key={p.value}
                    className={`paper-option ${settings.paperType === p.value ? 'active' : ''}`}
                    onClick={() => updateSettings({ paperType: p.value })}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Ink Color */}
            <div className="sidebar-section">
              <div className="sidebar-section-header">
                <Palette size={16} />
                <span>Ink Color</span>
              </div>
              <div className="color-options">
                {INK_COLORS.map(c => (
                  <button
                    key={c.value}
                    className={`color-swatch ${settings.inkColor === c.value ? 'active' : ''}`}
                    style={{ backgroundColor: c.value }}
                    onClick={() => updateSettings({ inkColor: c.value })}
                    title={c.label}
                  />
                ))}
                <label className="color-custom" title="Custom color">
                  <input
                    type="color"
                    value={settings.inkColor}
                    onChange={e => updateSettings({ inkColor: e.target.value })}
                  />
                  <span style={{ backgroundColor: settings.inkColor }} />
                </label>
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="sidebar-section">
              <div className="sidebar-section-header">
                <SlidersHorizontal size={16} />
                <span>Adjustments</span>
              </div>
              <div className="slider-controls">
                <div className="slider-control">
                  <div className="slider-label">
                    <span>Font Size</span>
                    <span className="slider-value">{settings.fontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="16"
                    max="30"
                    step="1"
                    value={settings.fontSize}
                    onChange={e => updateSettings({ fontSize: +e.target.value })}
                  />
                </div>
                <div className="slider-control">
                  <div className="slider-label">
                    <span>Line Spacing</span>
                    <span className="slider-value">{settings.lineHeight}px</span>
                  </div>
                  <input
                    type="range"
                    min="32"
                    max="56"
                    step="4"
                    value={settings.lineHeight}
                    onChange={e => updateSettings({ lineHeight: +e.target.value })}
                  />
                </div>
                <div className="slider-control">
                  <div className="slider-label">
                    <span>Jitter</span>
                    <span className="slider-value">{settings.jitter.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="6"
                    step="0.5"
                    value={settings.jitter}
                    onChange={e => updateSettings({ jitter: +e.target.value })}
                  />
                </div>
                <div className="slider-control">
                  <div className="slider-label">
                    <span>Fatigue</span>
                    <span className="slider-value">{settings.fatigueAmount.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={settings.fatigueAmount}
                    onChange={e => updateSettings({ fatigueAmount: +e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
