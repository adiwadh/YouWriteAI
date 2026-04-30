// Editor.jsx — Text input pane

import { PenLine } from 'lucide-react'

export default function Editor({ text, setText }) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const lines = text.split('\n').length
  const chars = text.length

  return (
    <div className="editor-wrap">
      <div className="editor-topbar">
        <span className="editor-icon"><PenLine size={16} /></span>
        <span className="editor-title">Write Your Text</span>
        <div className="editor-stats">
          <span>{words} <em>words</em></span>
          <span>{lines} <em>lines</em></span>
          <span>{chars} <em>chars</em></span>
        </div>
      </div>

      <textarea
        className="editor-area"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder={`Start typing your notes…\n\nTips:\n• Press Enter for a new paragraph\n• Double Enter = blank line spacing\n• Any text works — essays, bullet lists, formulas`}
        spellCheck={false}
        autoCorrect="off"
        autoCapitalize="off"
      />

      <div className="editor-foot">
        <span>↵ Enter for new paragraph  •  Blank line = visual gap</span>
      </div>
    </div>
  )
}
