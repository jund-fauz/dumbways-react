import { Context } from '@/context/Context'
import { useContext } from 'react'

export function useContextValue() {
	const context = useContext(Context)
	if (!context) throw new Error('useAuth must be within an AuthProvider')
	return context
}
