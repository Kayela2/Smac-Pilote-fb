interface SpinnerProps {
  fullScreen?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const SIZES = { sm: 16, md: 32, lg: 48 }

export default function Spinner({ fullScreen = false, size = 'md' }: SpinnerProps) {
  const px = SIZES[size]
  const spinner = (
    <div style={{
      width: px, height: px,
      borderRadius: '50%',
      border: '4px solid #e5e7eb',
      borderTopColor: '#a00000',
      animation: 'spin 0.8s linear infinite',
    }} />
  )

  if (fullScreen) {
    return (
      <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.8)', zIndex: 50 }}>
        {spinner}
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      {spinner}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
