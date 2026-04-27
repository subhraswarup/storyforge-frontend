import { useState } from 'react'
import { formatDate, formatWordCount } from '../../utils/formatDate.js'
import { Trash2, Pencil, Check, X, Loader2 } from 'lucide-react'

const STATUS_STYLES = {
  done: { label: 'Done', color: '#3dd9a4', bg: 'rgba(61,217,164,.12)' },
  processing: { label: 'Processing', color: '#f58220', bg: 'rgba(245,130,32,.12)' },
  error: { label: 'Error', color: '#ff6b8a', bg: 'rgba(255,107,138,.12)' },
  pending: { label: 'Pending', color: '#8a7eff', bg: 'rgba(138,126,255,.12)' },
}

export default function ProjectCard({ project, active, onClick, onDelete, onRename }) {
  const [editing, setEditing] = useState(false)
  const [newTitle, setNewTitle] = useState(project.title)
  const [deleting, setDeleting] = useState(false)
  const st = STATUS_STYLES[project.status] || STATUS_STYLES.pending

  async function handleDelete(e) {
    e.stopPropagation()
    if (!confirm('Delete this project?')) return
    setDeleting(true)
    await onDelete(project.id)
  }

  async function handleRename() {
    if (newTitle.trim() && newTitle !== project.title) {
      await onRename(project.id, newTitle.trim())
    }
    setEditing(false)
  }

  function handleEditClick(e) {
    e.stopPropagation()
    setNewTitle(project.title)
    setEditing(true)
  }

  return (
    <div
      onClick={() => !editing && onClick(project)}
      className={`group p-3 rounded-xl border cursor-pointer transition-all duration-150 ${
        active ? 'border-[rgba(var(--color-acc),0.5)]' : 'hover:border-[rgba(var(--color-acc),0.25)]'
      }`}
      style={{
        background: active ? 'rgba(var(--color-acc),0.06)' : 'rgb(var(--color-s1))',
        borderColor: active ? 'rgba(124,111,255,0.5)' : 'rgb(var(--color-bd))',
      }}
    >
      {/* Title row */}
      <div className="flex items-start gap-2 mb-1.5">
        {editing ? (
          <div className="flex items-center gap-1 flex-1" onClick={e => e.stopPropagation()}>
            <input
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleRename(); if (e.key === 'Escape') setEditing(false) }}
              className="input-base text-xs flex-1 py-1 px-2"
              autoFocus
            />
            <button onClick={handleRename} className="btn-icon w-6 h-6"><Check size={11} /></button>
            <button onClick={() => setEditing(false)} className="btn-icon w-6 h-6"><X size={11} /></button>
          </div>
        ) : (
          <>
            <p className="text-sm font-medium flex-1 leading-tight line-clamp-2"
              style={{ color: 'rgb(var(--color-tx2))' }}>
              {project.title || 'Untitled'}
            </p>
            <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity flex-shrink-0">
              <button onClick={handleEditClick} className="btn-icon w-6 h-6" title="Rename">
                <Pencil size={10} />
              </button>
              <button onClick={handleDelete} className="btn-icon w-6 h-6" title="Delete" disabled={deleting}>
                {deleting ? <Loader2 size={10} className="animate-spin" /> : <Trash2 size={10} />}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Meta */}
      <div className="flex items-center gap-2">
        <span className="text-xs px-1.5 py-0.5 rounded-full font-medium"
          style={{ background: st.bg, color: st.color }}>
          {project.status === 'processing' ? '⟳ ' : ''}{st.label}
        </span>
        <span className="text-xs text-faint">{formatWordCount(project.word_count)}</span>
        <span className="text-xs text-faint ml-auto">{formatDate(project.created_at)}</span>
      </div>
    </div>
  )
}
