import { useContextValue } from '@/hooks/useContextValue'
import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

export function PrivateRoute({ children }: { children: ReactNode }) {
	const { token } = useContextValue()
	if (!token) return <Navigate to='/login' replace />
	return <>{children}</>
}
