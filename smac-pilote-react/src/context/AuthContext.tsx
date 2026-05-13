import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { UserProfile } from '@/types/models'
import { getUserProfile, saveUserProfile, clearSession } from '@/lib/utils'

interface AuthContextValue {
  userProfile: UserProfile | null
  isAuthenticated: boolean
  login: (token: string, user: UserProfile) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const stored = getUserProfile()
    return stored.matricule ? stored : null
  })

  const login = useCallback((token: string, user: UserProfile) => {
    saveUserProfile(token, user)
    setUserProfile(user)
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setUserProfile(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        userProfile,
        isAuthenticated: !!userProfile?.matricule,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
