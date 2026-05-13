import { UserProfile } from '@/types/models'
import { Role } from '@/types/enums'

export function formatDateForInput(date: Date | string | undefined): string {
  if (!date) return ''
  const d = typeof date === 'string' ? new Date(date) : date
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatDate(date: Date | string | number | undefined | null): string | null {
  if (date == null || date === '') return null
  return new Date(date).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

export function getUserProfile(): UserProfile {
  return {
    firstName: sessionStorage.getItem('firstName') ?? '',
    lastName: sessionStorage.getItem('lastName') ?? '',
    matricule: Number(sessionStorage.getItem('matricule')),
    profilePicture: sessionStorage.getItem('profile-picture'),
    role: (sessionStorage.getItem('role') as Role) ?? Role.USER,
  }
}

export function saveUserProfile(token: string, user: UserProfile): void {
  sessionStorage.setItem('authToken', token)
  sessionStorage.setItem('lastName', user.lastName)
  sessionStorage.setItem('firstName', user.firstName)
  sessionStorage.setItem('matricule', String(user.matricule))
  sessionStorage.setItem('role', user.role)
}

export function clearSession(): void {
  sessionStorage.clear()
}

export function compare(a: number | string, b: number | string, isAsc: boolean): number {
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1)
}
