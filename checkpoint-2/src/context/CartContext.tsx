import { createContext } from 'react'

export type CartContextType = {
	products: Product[]
	addToCart: (id: number) => void
	minusCartQuantity: (id: number) => void
	deleteFromCart: (id: number) => void
	loading: boolean
	setLoading: (loadingStatus: boolean) => void
}

export type Product = { id: number; quantity: number }

export const CartContext = createContext<CartContextType | null>(null)
