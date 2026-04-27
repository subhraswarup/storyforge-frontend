import { Info } from 'lucide-react'
import SegmentCard from './SegmentCard.jsx'
import CopyButton from '../ui/CopyButton.jsx'
import EmptyState from '../ui/EmptyState.jsx'
import { Mic } from 'lucide-react'

export default function NarrationTab({ segments = [] }) {
  const allText = segments.map(s => s.tagged_text).join('\n\n')

  return (
    <div className="flex flex-col gap-4 animate-fade-in">
      {/* Info banner */}
      <div className="flex items-start gap-3 p-3 rounded-xl border text-sm"
        style={{ background: 'rgba(var(--color-acc),0.06)', borderColor: 'rgba(var(--color-acc),0.2)' }}>
        <Info size={16} style={{ color: 'rgb(var(--color-acc))' }} className="mt-0.5 flex-shrink-0" />
        <div style={{ color: 'rgb(var(--color-tx))' }}>
          <strong style={{ color: 'rgb(var(--color-acc))' }}>ElevenLabs v3</strong> — Each segment includes emotion tags like{' '}
          <code className="text-xs px-1 py-0.5 rounded" style={{ background: 'rgba(var(--color-acc),0.15)', color: 'rgb(var(--color-acc))' }}>[angry]</code>{' '}
          <code className="text-xs px-1 py-0.5 rounded" style={{ background: 'rgba(var(--color-acc),0.15)', color: 'rgb(var(--color-acc))' }}>[whisper]</code>{' '}
          ready to paste directly into ElevenLabs.
        </div>
      </div>

      {segments.length > 0 ? (
        <>
          {/* Copy all */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">{segments.length} segment{segments.length !== 1 ? 's' : ''}</p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">Copy all</span>
              <CopyButton text={allText} label="Copy all narration" size="md" />
            </div>
          </div>
          {/* Segments */}
          <div className="flex flex-col gap-3">
            {segments.map(seg => (
              <SegmentCard key={seg.id || seg.position} segment={seg} type="narration" />
            ))}
          </div>
        </>
      ) : (
        <EmptyState icon={Mic} title="No narration yet" description="Generate a story to see ElevenLabs v3 narration segments." />
      )}
    </div>
  )
}
