import CopyButton from '../ui/CopyButton.jsx'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

const EMOTION_CLASSES = {
  angry: 'chip-angry', sad: 'chip-sad', happy: 'chip-happy',
  excited: 'chip-excited', scared: 'chip-scared', disgusted: 'chip-neutral',
  surprised: 'chip-excited', whisper: 'chip-whisper', shout: 'chip-angry',
  laugh: 'chip-laugh', cry: 'chip-cry', neutral: 'chip-neutral',
}

function getEmotionClass(emotion) {
  if (!emotion) return 'chip-default'
  return EMOTION_CLASSES[emotion.toLowerCase()] || 'chip-default'
}

export default function SegmentCard({ segment, type }) {
  const [cameraOpen, setCameraOpen] = useState(false)
  const isNarration = type === 'narration'
  const content = isNarration ? segment.tagged_text : segment.prompt_text
  const label = isNarration ? segment.emotion : segment.mood
  const position = segment.position

  return (
    <div className="card p-4 flex flex-col gap-3 animate-slide-up hover:border-[rgba(var(--color-acc),0.3)] transition-colors">
      {/* Header */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold px-2 py-0.5 rounded-md flex-shrink-0"
          style={{ background: 'rgba(var(--color-acc),0.1)', color: 'rgb(var(--color-acc))' }}>
          {isNarration ? `#${position}` : segment.scene_title || `Scene ${position}`}
        </span>

        {label && (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${getEmotionClass(label)}`}>
            {label}
          </span>
        )}

        {!isNarration && segment.mood && segment.mood !== label && (
          <span className="text-xs text-muted">{segment.visual_desc}</span>
        )}

        <div className="ml-auto">
          <CopyButton text={content} label={isNarration ? 'Copy narration' : 'Copy scene prompt'} />
        </div>
      </div>

      {/* Content */}
      <pre className="text-sm leading-relaxed whitespace-pre-wrap font-sans m-0 p-3 rounded-lg"
        style={{ background: 'rgb(var(--color-s2))', color: 'rgb(var(--color-tx2))' }}>
        {content}
      </pre>

      {/* Scene extra: visual description + camera notes */}
      {!isNarration && segment.visual_desc && (
        <p className="text-xs text-muted leading-relaxed">{segment.visual_desc}</p>
      )}

      {!isNarration && segment.camera_notes && (
        <div>
          <button
            onClick={() => setCameraOpen(o => !o)}
            className="flex items-center gap-1 text-xs text-muted hover:text-body transition-colors"
          >
            {cameraOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            Camera notes
          </button>
          {cameraOpen && (
            <p className="mt-1 text-xs text-muted pl-4 border-l-2"
              style={{ borderColor: 'rgb(var(--color-acc))' }}>
              {segment.camera_notes}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
