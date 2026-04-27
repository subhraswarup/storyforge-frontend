import { useDispatch } from 'react-redux'
import { setShowSignupModal, setShowLoginModal } from '../store/uiSlice.js'
import { Mic, Image, Database, ArrowRight, Sparkles, Zap, Lock } from 'lucide-react'

const FEATURES = [
  {
    icon: Mic,
    title: 'ElevenLabs v3 Narration',
    desc: 'AI analyzes every segment of your story and adds precise emotion tags — [angry], [whisper], [laugh] — ready to paste into ElevenLabs.',
    color: 'var(--color-acc)',
  },
  {
    icon: Image,
    title: 'Google Flow Scene Prompts',
    desc: 'Each scene is converted into a detailed Veo 2 / Imagen prompt with camera notes, lighting, mood, and visual direction.',
    color: 'var(--color-acc2)',
  },
  {
    icon: Database,
    title: 'Project History',
    desc: 'All your stories are saved to the cloud. Return to any project, copy segments, or use them again anytime.',
    color: '#3dd9a4',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    desc: 'Powered by Claude AI with streaming — watch narration and scenes appear in real time as they\'re generated.',
    color: '#e879f9',
  },
]

export default function Home() {
  const dispatch = useDispatch()

  return (
    <main className="flex-1 flex flex-col animate-fade-in">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-20 sm:py-28 gap-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-2"
          style={{ background: 'rgba(var(--color-acc),0.08)', borderColor: 'rgba(var(--color-acc),0.25)', color: 'rgb(var(--color-acc))' }}>
          <Sparkles size={12} />
          Powered by Claude AI
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight max-w-3xl"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: 'rgb(var(--color-tx2))' }}>
          Turn your story into{' '}
          <span className="gradient-text">audio & visuals</span>
        </h1>

        <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed">
          Paste any story and instantly get ElevenLabs v3-tagged narration segments and Google Flow scene prompts — ready to produce.
        </p>

        <div className="flex items-center gap-3 flex-wrap justify-center">
          <button onClick={() => dispatch(setShowSignupModal(true))} className="btn-primary text-base px-6 py-3">
            <Sparkles size={18} />
            Start for free
            <ArrowRight size={16} />
          </button>
          <button onClick={() => dispatch(setShowLoginModal(true))} className="btn-ghost text-base px-6 py-3">
            Sign in
          </button>
        </div>
      </section>

      {/* Demo preview */}
      <section className="px-4 sm:px-8 pb-16 max-w-4xl mx-auto w-full">
        <div className="card p-4 sm:p-6 overflow-hidden">
          <div className="flex items-center gap-1.5 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="text-xs text-faint ml-2">Narration Preview</span>
          </div>
          <div className="flex flex-col gap-2">
            {[
              { n: 1, emotion: 'neutral', text: 'The old lighthouse stood at the edge of the cliff, its beam sweeping the fog.' },
              { n: 2, emotion: 'scared', text: '[scared] "Something\'s out there," she whispered, pressing against the cold stone wall.' },
              { n: 3, emotion: 'excited', text: '[excited] The signal light blinked three times — the code they had agreed on years ago!' },
            ].map(seg => (
              <div key={seg.n} className="card p-3 flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-1.5 py-0.5 rounded"
                    style={{ background: 'rgba(var(--color-acc),0.1)', color: 'rgb(var(--color-acc))' }}>
                    #{seg.n}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full border chip-${seg.emotion}`}>
                    {seg.emotion}
                  </span>
                  <div className="ml-auto btn-icon opacity-50 cursor-default">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                    </svg>
                  </div>
                </div>
                <p className="text-sm leading-relaxed font-mono" style={{ color: 'rgb(var(--color-tx2))' }}>{seg.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 sm:px-8 pb-20 max-w-4xl mx-auto w-full">
        <h2 className="text-2xl font-bold text-center mb-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Everything you need to produce
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURES.map(f => {
            const Icon = f.icon
            return (
              <div key={f.title} className="card p-5 flex flex-col gap-3 hover:border-[rgba(var(--color-acc),0.3)] transition-colors">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `rgba(${f.color.replace('var(--color-', '').replace(')', '')},0.1)`.replace('var(--color-acc)', 'var(--color-acc)').replace('var(--color-acc2)', 'var(--color-acc2)') }}>
                  <Icon size={20} style={{ color: f.color.startsWith('#') ? f.color : `rgb(var(${f.color.slice(4,-1)}))` }} />
                </div>
                <div>
                  <h3 className="font-semibold mb-1" style={{ color: 'rgb(var(--color-tx2))' }}>{f.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 text-center"
        style={{ background: 'rgba(var(--color-acc),0.04)', borderTop: '1px solid rgb(var(--color-bd))' }}>
        <div className="flex items-center justify-center gap-2 mb-3">
          <Lock size={14} className="text-muted" />
          <span className="text-sm text-muted">Secure login · Your stories stay private</span>
        </div>
        <h2 className="text-2xl font-bold mb-4">Ready to create?</h2>
        <button onClick={() => dispatch(setShowSignupModal(true))} className="btn-primary text-base px-8 py-3">
          <Sparkles size={18} />
          Get started free
        </button>
      </section>
    </main>
  )
}
