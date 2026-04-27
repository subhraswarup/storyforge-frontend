import { useState, useRef } from 'react'
import { Sparkles, X, AlertTriangle } from 'lucide-react'

const MAX_CHARS = 20000
const WARN_CHARS = 16000

export default function StoryInput({ onGenerate, generating }) {
  const [story, setStory] = useState('')
  const [title, setTitle] = useState('')
  const textareaRef = useRef(null)
  const chars = story.length
  const wordCount = story.trim() ? story.trim().split(/\s+/).length : 0
  const isOverLimit = chars > MAX_CHARS
  const isNearLimit = chars > WARN_CHARS

  function autoTitle(text) {
    const first = text.split('\n')[0].trim()
    return first.length > 60 ? first.slice(0, 60) + '…' : first
  }

  function handleStoryChange(e) {
    const val = e.target.value
    setStory(val)
    if (!title || title === autoTitle(story)) {
      setTitle(autoTitle(val))
    }
    // auto-resize
    const el = textareaRef.current
    if (el) { el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px' }
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!story.trim() || generating || isOverLimit) return
    onGenerate({ story: story.trim(), title: title.trim() || 'Untitled Story' })
  }

  function handleClear() {
    setStory('')
    setTitle('')
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  return (
    <form onSubmit={handleSubmit} className="card p-5 flex flex-col gap-4">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-muted uppercase tracking-wide">Project Title</label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Auto-generated from your story…"
          className="input-base"
          maxLength={100}
        />
      </div>

      {/* Story textarea */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-muted uppercase tracking-wide">Your Story</label>
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={story}
            onChange={handleStoryChange}
            placeholder="Paste or type your story here…&#10;&#10;The AI will break it into ElevenLabs v3 narration segments with emotion tags, and generate scene-by-scene visual prompts for Google Flow."
            className="input-base resize-none min-h-[200px] leading-relaxed"
            style={{ maxHeight: '500px', overflow: 'auto' }}
            disabled={generating}
          />
          {story && (
            <button type="button" onClick={handleClear}
              className="absolute top-3 right-3 btn-icon opacity-60 hover:opacity-100"
              title="Clear">
              <X size={13} />
            </button>
          )}
        </div>

        {/* Counter */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted">{wordCount.toLocaleString()} words</span>
          <span className={isOverLimit ? 'text-red-400 font-semibold' : isNearLimit ? 'text-amber-400' : 'text-faint'}>
            {chars.toLocaleString()} / {MAX_CHARS.toLocaleString()} chars
          </span>
        </div>

        {isNearLimit && !isOverLimit && (
          <div className="flex items-center gap-2 text-xs text-amber-400">
            <AlertTriangle size={13} />
            Approaching character limit. Very long stories may yield less accurate results.
          </div>
        )}
        {isOverLimit && (
          <div className="flex items-center gap-2 text-xs text-red-400">
            <AlertTriangle size={13} />
            Story exceeds {MAX_CHARS.toLocaleString()} character limit. Please shorten it.
          </div>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!story.trim() || generating || isOverLimit}
        className="btn-primary self-end"
      >
        <Sparkles size={16} />
        {generating ? 'Generating…' : 'Generate'}
      </button>
    </form>
  )
}
