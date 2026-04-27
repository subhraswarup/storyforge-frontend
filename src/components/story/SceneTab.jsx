import { Info, Image } from 'lucide-react'
import SegmentCard from './SegmentCard.jsx'
import CopyButton from '../ui/CopyButton.jsx'
import EmptyState from '../ui/EmptyState.jsx'

export default function SceneTab({ scenes = [] }) {
  const allText = scenes.map(s => `${s.scene_title}\n${s.prompt_text}`).join('\n\n---\n\n')

  return (
    <div className="flex flex-col gap-4 animate-fade-in">
      {/* Info banner */}
      <div className="flex items-start gap-3 p-3 rounded-xl border text-sm"
        style={{ background: 'rgba(var(--color-acc2),0.06)', borderColor: 'rgba(var(--color-acc2),0.25)' }}>
        <Info size={16} style={{ color: 'rgb(var(--color-acc2))' }} className="mt-0.5 flex-shrink-0" />
        <div style={{ color: 'rgb(var(--color-tx))' }}>
          <strong style={{ color: 'rgb(var(--color-acc2))' }}>Google Flow / Veo 2</strong> — Each scene includes a detailed visual prompt with camera notes.
          Copy individual scenes or all at once for batch generation.
        </div>
      </div>

      {scenes.length > 0 ? (
        <>
          {/* Copy all */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">{scenes.length} scene{scenes.length !== 1 ? 's' : ''}</p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">Copy all</span>
              <CopyButton text={allText} label="Copy all scene prompts" size="md" />
            </div>
          </div>
          {/* Scenes */}
          <div className="flex flex-col gap-3">
            {scenes.map(scene => (
              <SegmentCard key={scene.id || scene.position} segment={scene} type="scene" />
            ))}
          </div>
        </>
      ) : (
        <EmptyState icon={Image} title="No scenes yet" description="Generate a story to see scene-by-scene visual prompts for Google Flow." />
      )}
    </div>
  )
}
