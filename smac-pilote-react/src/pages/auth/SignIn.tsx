import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '@/context/AuthContext'
import { authService } from '@/services/auth.service'
import { userService } from '@/services/user.service'
import { AuthResponse } from '@/types/responses'
import Modal from '@/components/ui/Modal'

interface SignInForm {
  matricule: string
  password: string
}

interface ModalState { title: string; message: string }

export default function SignIn() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'ok' | 'error'>('idle')
  const [modal, setModal] = useState<ModalState | null>(null)

  const { register, handleSubmit, formState: { errors }, watch } = useForm<SignInForm>()
  const passwordValue = watch('password', '')

  const openModal = (title: string, message: string) => setModal({ title, message })
  const closeModal = () => setModal(null)

  const onSubmit = async (data: SignInForm) => {
    setLoading(true)
    try {
      const response = await authService.authenticate({ login: data.matricule, password: data.password })
      const result = response.data
      if (result.type !== 'SUCCESS') throw new Error('Identifiants invalides')

      const authData = result.data as AuthResponse
      login(authData.token, authData.user)

      userService.getUserPhoto(authData.user.matricule).then(res => {
        const pic = res.data?.data?.profilePicture ?? null
        if (pic) sessionStorage.setItem('profile-picture', pic)
      })

      setConnectionStatus('ok')
      navigate('/dashboard')
    } catch {
      setConnectionStatus('error')
      openModal('Erreur de connexion', 'Matricule ou mot de passe incorrect. Veuillez réessayer.')
    } finally {
      setLoading(false)
    }
  }

  const lightColor = { idle: '#9ca3af', ok: '#22c55e', error: '#ef4444' }[connectionStatus]

  return (
    /* fond rouge auth exact : #af101d */
    <div style={{ display: 'flex', margin: 0, padding: 0, alignItems: 'center', justifyContent: 'center', minHeight: '100vh', minWidth: '100dvw', backgroundColor: '#af101d', borderRadius: 0 }}>
      <div style={{ marginLeft: 'auto', marginRight: 'auto', paddingLeft: '1rem', paddingRight: '1rem', paddingTop: '2rem', paddingBottom: '2rem' }}>

        <img src="/logos/smacblanc.png" alt="SMAC" style={{ display: 'block', margin: '0 auto 2rem' }} width={150} height={Math.round(150 / 2.29)} />

        {/* Card */}
        <div style={{ maxWidth: 448, width: '100%', backgroundColor: 'white', padding: '2rem', borderRadius: '0.75rem', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>

          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111827', lineHeight: 1.4, margin: 0, flexGrow: 1 }}>
              Connexion sécurisée SMAC-PILOTE
            </h1>
            <div
              style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: lightColor, flexShrink: 0, marginLeft: '1rem', marginTop: 4, transition: 'background-color 0.3s' }}
              title={connectionStatus === 'ok' ? 'Connecté' : connectionStatus === 'error' ? 'Erreur de connexion' : 'Déconnecté'}
            />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div style={{ marginBottom: '1rem' }}>
              <label htmlFor="matricule" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.25rem' }}>
                Matricule
              </label>
              <input
                id="matricule"
                type="text"
                placeholder="Ex: 012345"
                style={{
                  width: '100%', padding: '0.5rem 1rem', border: `1px solid ${errors.matricule ? '#f87171' : '#d1d5db'}`,
                  borderRadius: '0.5rem', fontSize: '1rem', outline: 'none', boxSizing: 'border-box',
                  transition: 'border-color 0.2s',
                }}
                {...register('matricule', { required: true })}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="password" style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.25rem' }}>
                Mot de passe
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  autoComplete="off"
                  style={{
                    width: '100%', padding: '0.5rem 3rem 0.5rem 1rem',
                    border: `1px solid ${errors.password ? '#f87171' : '#d1d5db'}`,
                    borderRadius: '0.5rem', fontSize: '1rem', outline: 'none', boxSizing: 'border-box',
                    /* hide ms reveal */
                    MsReveal: 'none',
                  } as React.CSSProperties}
                  {...register('password', { required: true })}
                />
                {passwordValue.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', padding: 0, display: 'flex' }}
                    title="Afficher/Masquer le mot de passe"
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" style={{ width: 20, height: 20 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" style={{ width: 20, height: 20 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                display: 'block', textAlign: 'center', width: '100%',
                backgroundColor: '#a00000', color: 'white', fontWeight: 600,
                padding: '0.625rem', borderRadius: '0.5rem', border: 'none',
                fontSize: '1rem', cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background-color 0.2s, transform 0.1s',
                opacity: loading ? 0.7 : 1,
              }}
              onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#8b0000' }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#a00000' }}
            >
              {loading ? (
                <span style={{ display: 'inline-block', width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite', verticalAlign: 'middle' }} />
              ) : 'Se connecter'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <button type="button" onClick={() => openModal('Récupération de mot de passe', "Votre matricule et votre mot de passe figurent sur le document qui vous a été envoyé à votre domicile par courrier. Merci de consulter ce document pour retrouver ces informations nécessaires à votre connexion.")}
              style={{ background: 'none', border: 'none', fontSize: '0.875rem', color: '#a00000', cursor: 'pointer', padding: 0 }}>
              Mot de passe oublié ?
            </button>
            <span style={{ margin: '0 0.5rem', color: '#d1d5db' }}>|</span>
            <button type="button" onClick={() => openModal('Aide à la connexion', 'Si vous rencontrez des difficultés pour vous connecter, veuillez contacter la GRH de votre agence SMAC ou par email à <a href="mailto:RH@smac-sa.com" style="color:#2563eb;text-decoration:underline">RH@smac-sa.com</a>.')}
              style={{ background: 'none', border: 'none', fontSize: '0.875rem', color: '#a00000', cursor: 'pointer', padding: 0 }}>
              Problème de connexion ?
            </button>
          </div>
        </div>
      </div>

      {modal && <Modal title={modal.title} message={modal.message} onClose={closeModal} />}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
