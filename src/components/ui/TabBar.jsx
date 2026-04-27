import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../../store/uiSlice.js'
import { Mic, Image } from 'lucide-react'

const TABS = [
  { id: 'narration', label: 'Narration', icon: Mic, desc: 'ElevenLabs v3' },
  { id: 'scenes', label: 'Scene Prompts', icon: Image, desc: 'Google Flow / Veo' },
]

export default function TabBar({ narrationCount = 0, sceneCount = 0 }) {
  const dispatch = useDispatch()
  const activeTab = useSelector(s => s.ui.activeTab)
  const counts = { narration: narrationCount, scenes: sceneCount }

  return (
    <div className="flex gap-1 p-1 rounded-xl border" style={{ background: 'rgb(var(--color-s2))', borderColor: 'rgb(var(--color-bd))' }}>
      {TABS.map(tab => {
        const Icon = tab.icon
        const active = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => dispatch(setActiveTab(tab.id))}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
            style={active ? {
              background: 'rgb(var(--color-bg))',
              color: 'rgb(var(--color-tx2))',
              boxShadow: 'var(--shadow-sm)',
            } : {
              color: 'rgb(var(--color-tx))',
            }}
          >
            <Icon size={15} />
            <span>{tab.label}</span>
            {counts[tab.id] > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-xs font-semibold"
                style={{
                  background: active ? 'rgba(var(--color-acc), 0.12)' : 'rgba(var(--color-tx3), 0.2)',
                  color: active ? 'rgb(var(--color-acc))' : 'rgb(var(--color-tx3))',
                }}>
                {counts[tab.id]}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
