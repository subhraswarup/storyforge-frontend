export default function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen" style={{ background: 'rgb(var(--color-bg))' }}>
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-transparent animate-spin"
          style={{ borderTopColor: 'rgb(var(--color-acc))' }} />
        <p className="text-sm text-muted">Loading StoryForge…</p>
      </div>
    </div>
  )
}
