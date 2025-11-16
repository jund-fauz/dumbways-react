import { useAuth } from '@/hooks/useAuth'
import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

export function PrivateRoute({ children }: { children: ReactNode }) {
	const { token } = useAuth()
	if (!token) return <Navigate to='/login' replace />
	return <>{children}</>
}
