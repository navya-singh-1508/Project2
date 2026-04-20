export default function LoadingState({ label = 'Loading…' }) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="loading-state__spinner" aria-hidden />
      <span className="loading-state__label">{label}</span>
    </div>
  )
}
