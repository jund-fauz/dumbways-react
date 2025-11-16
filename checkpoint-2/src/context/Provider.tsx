import { ReactNode, useState } from 'react'
import { Context } from './Context'

export function Provider({ children }: { children: ReactNode }) {
	const [token, setToken] = useState<string | null>(() =>
		localStorage.getItem('token')
	)

	const [favorites, setFavorites] = useState<Array<number>>(() => {
		const raw = localStorage.getItem('favorites')
		return raw ? raw.split(',').map((item) => Number(item)) : []
	})

	const login = (token: string) => {
		localStorage.setItem('token', token)
		setToken(token)
	}

	const logout = () => {
		localStorage.removeItem('token')
		setToken(null)
	}

	const addFavorites = (movieId: number) => {
		setFavorites((prev) => {
			if (prev.includes(movieId)) return prev
			const next = [...prev, movieId]
			localStorage.setItem('favorites', next.join(','))
			return next
		})
	}

	const removeFavorites = (movieId: number) => {
		setFavorites((prev) => {
			const next = prev.filter((id) => id !== movieId)
			if (next.length > 0) localStorage.setItem('favorites', next.join(','))
			else localStorage.removeItem('favorites')
			return next
		})
	}

	return (
		<Context.Provider
			value={{ token, login, logout, favorites, addFavorites, removeFavorites }}
		>
			{children}
		</Context.Provider>
	)
}
