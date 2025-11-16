import { createContext } from 'react'

export type ContextType = {
	token: string | null
	login: (token: string) => void
	logout: () => void
	addFavorites: (movieId: number) => void
	removeFavorites: (movieId: number) => void
	favorites: Array<number> | undefined
}

export const Context = createContext<ContextType | null>(null)