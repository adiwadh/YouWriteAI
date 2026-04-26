// App.jsx — Root component

import { useState, useRef, useCallback } from 'react'
import Editor from './components/Editor'
import Preview from './components/Preview'
import Toolbar from './components/Toolbar'

const SAMPLE = `Chapter 4 — The Nervous System

The nervous system is the body's command centre, responsible for coordinating actions and transmitting signals between different parts of the body.

Major divisions:
1. Central Nervous System (CNS) — brain and spinal cord
2. Peripheral Nervous System (PNS) — all other nerves

Neurons are the basic units of the nervous system. Each neuron consists of:
• Cell body (soma) — contains the nucleus
• Dendrites — receive incoming signals
• Axon — transmits signals away from the cell body
• Myelin sheath — insulating layer that speeds up transmission

The synapse is the junction between two neurons. Neurotransmitters carry signals across the synaptic cleft. Key neurotransmitters include dopamine, serotonin, and acetylcholine.

Action potentials are electrical signals that travel along the axon. They follow the all-or-nothing principle — either fire fully or not at all.

Reflex arcs bypass the brain entirely! Sensory neuron → spinal cord → motor neuron.

*Remember to revise the diagram of a motor neuron for Thursday's practical.*`

export default function App() {
  const [text, setText] = useState(SAMPLE)
  const [settings, setSettings] = useState({
    font:           'Caveat',
    fontSize:       22,
    inkColor:       '#1a237e',
    paperType:      'ruled',
    lineHeight:     40,
    jitter:         2.5,
    fatigueAmount:  0.4,
  })

  const pageCanvasRefs = useRef([])

  const updateSettings = useCallback((patch) => {
    setSettings(prev => ({ ...prev, ...patch }))
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>YouWriterAI</h1>
        <p>Transform your text into beautiful handwritten notes with AI</p>
      </header>
      <Toolbar
        settings={settings}
        updateSettings={updateSettings}
        pageCanvasRefs={pageCanvasRefs}
        text={text}
      />
      <div className="workspace">
        <div className="pane pane-editor">
          <Editor text={text} setText={setText} />
        </div>
        <div className="pane pane-preview">
          <Preview
            text={text}
            settings={settings}
            pageCanvasRefs={pageCanvasRefs}
          />
        </div>
      </div>
    </div>
  )
}
