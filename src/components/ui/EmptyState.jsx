export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 animate-fade-in">
      {Icon && (
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: 'rgba(var(--color-acc), 0.1)' }}>
          <Icon size={28} style={{ color: 'rgb(var(--color-acc))' }} />
        </div>
      )}
      <div className="text-center">
        <h3 className="text-base font-semibold mb-1" style={{ color: 'rgb(var(--color-tx2))' }}>{title}</h3>
        {description && <p className="text-sm text-muted max-w-xs">{description}</p>}
      </div>
      {action}
    </div>
  )
}
