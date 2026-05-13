import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { getProfilePictureAlias } from '@/types/models'
import { authService } from '@/services/auth.service'

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Mes Chantiers',
  '/my-tasks': 'Mes Actions',
  '/planning': 'Planning',
}

export default function AppLayout() {
  const { userProfile, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const pageTitle =
    PAGE_TITLES[location.pathname] ??
    (location.pathname.startsWith('/project-details') ? 'Détails du Projet' : 'SMAC PILOTE')

  const handleLogout = async () => {
    try { await authService.logout() } catch { /* ignore */ } finally {
      logout()
      navigate('/authentication/signin')
    }
  }

  const alias = userProfile ? getProfilePictureAlias(userProfile) : 'NA'
  const hasPicture =
    userProfile?.profilePicture &&
    userProfile.profilePicture !== 'undefined' &&
    userProfile.profilePicture !== 'null'

  return (
    <div style={{ display: 'flex', height: '100dvh', width: '100dvw', backgroundColor: '#f9fafb', fontFamily: "'Inter', sans-serif", color: '#1f2937' }}>

      {/* ── Sidebar ── */}
      <aside style={{
        width: 280,
        backgroundColor: '#a00000',
        color: 'white',
        padding: '2rem 1.5rem',
        display: 'flex',
        flexShrink: 0,
        flexDirection: 'column',
        borderTopRightRadius: '1rem',
        borderBottomRightRadius: '1rem',
        boxShadow: '4px 0 10px rgba(0,0,0,0.1)',
        overflowY: 'auto',
      }}>
        <div style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '3rem', textAlign: 'center' }}>
          <img src="/logos/smacblanc.png" alt="SMAC PILOTE" style={{ display: 'block', margin: '0 auto 0.5rem' }} width={150} height={Math.round(150 / 2.29)} />
          <span style={{ lineHeight: '2rem', fontSize: '1rem' }}>SMAC PILOTE</span>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column' }}>
          {[
            { to: '/dashboard', label: 'Mes chantiers' },
            { to: '/my-tasks',  label: 'Mes actions' },
            { to: '/planning',  label: 'Planning' },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                padding: '1rem 1.5rem',
                marginBottom: '0.75rem',
                borderRadius: '0.75rem',
                color: 'white',
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'background-color 0.2s ease, transform 0.1s ease',
                backgroundColor: isActive ? '#b01a1a' : 'transparent',
                boxShadow: isActive ? 'inset 0 2px 4px rgba(0,0,0,0.1)' : 'none',
              })}
              onMouseEnter={e => {
                const el = e.currentTarget
                if (!el.classList.contains('active-nav')) {
                  el.style.backgroundColor = 'rgba(255,255,255,0.15)'
                  el.style.transform = 'translateX(5px)'
                }
              }}
              onMouseLeave={e => {
                const el = e.currentTarget
                const isActive = location.pathname === to || (to === '/dashboard' && location.pathname.startsWith('/project-details'))
                el.style.backgroundColor = isActive ? '#b01a1a' : 'transparent'
                el.style.transform = 'none'
              }}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
          <button
            onClick={handleLogout}
            style={{ width: '100%', background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', cursor: 'pointer', padding: '0.5rem', borderRadius: '0.5rem', transition: 'color 0.2s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'white' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.7)' }}
          >
            Déconnexion
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main style={{
        flexGrow: 1,
        maxWidth: '100%',
        maxHeight: '100%',
        overflowY: 'auto',
        padding: '1.5rem',
        backgroundColor: '#f9fafb',
        borderRadius: '1rem',
        margin: '1.5rem',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid #e5e7eb' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 600, color: '#1f2937', margin: 0 }}>{pageTitle}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ color: '#374151', fontWeight: 500 }}>
              {userProfile?.firstName ?? 'Prénom'} {userProfile?.lastName ?? 'Nom'}
              {' : '}{userProfile?.matricule ?? '—'}
            </span>
            <div style={{
              width: 40, height: 40,
              backgroundColor: '#d1d5db',
              borderRadius: '50%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color: '#6b7280',
              fontWeight: 600,
              fontSize: '1.1rem',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {hasPicture
                ? <img src={userProfile!.profilePicture!} alt={alias} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                : alias
              }
            </div>
          </div>
        </div>

        {/* Page */}
        <Outlet />
      </main>
    </div>
  )
}
