import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div style={{
      display: 'grid', placeItems: 'center',
      minHeight: '100vh', minWidth: '100dvw',
      backgroundColor: '#7f1d1d',
      padding: '6rem 1.5rem',
    }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '4.5rem', fontWeight: 600, color: '#fb923c', margin: 0 }}>404</p>
        <h1 style={{ marginTop: '1rem', fontSize: '3rem', fontWeight: 600, color: 'white', letterSpacing: '-0.02em' }}>
          Page introuvable
        </h1>
        <p style={{ marginTop: '1.5rem', fontSize: '1.125rem', color: '#e5e7eb', fontWeight: 500 }}>
          Désolé, nous n'avons pas trouvé la page que vous recherchez.
        </p>
        <div style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              borderRadius: '0.375rem', backgroundColor: '#f97316', padding: '0.625rem 0.875rem',
              fontSize: '0.875rem', fontWeight: 600, color: 'white', border: 'none',
              cursor: 'pointer', boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#fb923c' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#f97316' }}
          >
            Retourner
          </button>
          <a
            href="#"
            style={{ fontSize: '0.875rem', fontWeight: 600, color: 'white', textDecoration: 'none' }}
          >
            Contacter l'assistance <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  )
}
