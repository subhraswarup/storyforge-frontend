import { Mic, Image, Sparkles } from 'lucide-react'

const PHASES = {
  narration: { icon: Mic, label: 'Analyzing narration & adding emotion tags…', color: 'var(--color-acc)' },
  scenes: { icon: Image, label: 'Generating scene prompts for Google Flow…', color: 'var(--color-acc2)' },
}

function SkeletonCard() {
  return (
    <div className="card p-4 flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <div className="skeleton w-8 h-5" />
        <div className="skeleton w-16 h-5" />
        <div className="skeleton w-8 h-8 ml-auto rounded-lg" />
      </div>
      <div className="flex flex-col gap-2">
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-5/6" />
        <div className="skeleton h-4 w-4/6" />
      </div>
    </div>
  )
}

export default function ProcessingState({ phase, liveSegments = [] }) {
  const phaseInfo = PHASES[phase] || PHASES.narration
  const PhaseIcon = phaseInfo.icon

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Phase indicator */}
      <div className="flex items-center gap-4 p-4 rounded-xl border"
        style={{ background: `rgba(${phaseInfo.color.replace('var(--color-', '').replace(')', '')}, 0.06)`.replace('var(--color-acc)', 'var(--color-acc)'), borderColor: `rgba(var(--color-acc), 0.2)` }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `rgba(var(--color-acc), 0.12)` }}>
          <PhaseIcon size={20} style={{ color: `rgb(var(--color-acc))` }} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium" style={{ color: 'rgb(var(--color-tx2))' }}>{phaseInfo.label}</p>
          <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgb(var(--color-s2))' }}>
            <div className="h-full rounded-full animate-pulse"
              style={{ background: `linear-gradient(90deg, rgb(var(--color-acc)), rgb(var(--color-acc2)))`, width: phase === 'scenes' ? '60%' : '30%', transition: 'width 0.5s ease' }} />
          </div>
        </div>
        <div className="w-5 h-5 rounded-full border-2 border-transparent animate-spin flex-shrink-0"
          style={{ borderTopColor: 'rgb(var(--color-acc))' }} />
      </div>

      {/* Live segments as they arrive */}
      {liveSegments.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="text-xs text-muted flex items-center gap-1">
            <Sparkles size={12} /> {liveSegments.length} segment{liveSegments.length !== 1 ? 's' : ''} ready
          </p>
          {liveSegments.slice(-3).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* Skeleton placeholders */}
      <div className="flex flex-col gap-3 opacity-40">
        {[1, 2, 3].map(i => <SkeletonCard key={i} />)}
      </div>
    </div>
  )
}
