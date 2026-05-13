export default function ProgressBar({ value }: { value: number | null }) {
  const pct = value ?? 0
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <div className="progress-bar-table-container" style={{ width: 120 }} title={`${pct}%`}>
        <div className="progress-bar-table-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress-text">{pct}%</span>
    </div>
  )
}
