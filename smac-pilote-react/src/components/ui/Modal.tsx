interface ModalProps {
  title: string
  message: string
  onClose: () => void
}

export default function Modal({ title, message, onClose }: ModalProps) {
  return (
    <div
      style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '0.75rem', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', maxWidth: 400, width: '100%', margin: '0 1rem' }}>
        <h4 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: '#111827' }}>{title}</h4>
        <p
          style={{ color: '#374151', marginBottom: '1.5rem', fontSize: '0.95rem', lineHeight: 1.6 }}
          dangerouslySetInnerHTML={{ __html: message }}
        />
        <button
          onClick={onClose}
          style={{ width: '100%', backgroundColor: '#a00000', color: 'white', fontWeight: 600, padding: '0.5rem', borderRadius: '0.5rem', border: 'none', fontSize: '1rem', cursor: 'pointer', transition: 'background-color 0.2s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#8b0000' }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#a00000' }}
        >
          J'ai compris
        </button>
      </div>
    </div>
  )
}
