import { ReactNode, useState } from 'react'
import { CartContext, Product } from './CartContext'

export const CartProvider = ({ children }: { children: ReactNode }) => {
	const [products, setProducts] = useState<Product[]>([])
	const [loading, setLoading] = useState(false)

	const addToCart = (id: number) => {
		setLoading(true)
		setProducts((prev) => {
			let contain = false
			for (let product of prev.values()) if (product.id == id) contain = true
			if (contain)
				return prev.map((product) =>
					product.id == id
						? { ...product, quantity: product.quantity + 1 }
						: product
				)
			else return [...prev, { id, quantity: 1 }]
		})
		setTimeout(() => setLoading(false), 500)
	}

	const minusCartQuantity = (id: number) => {
		setLoading(true)
		setProducts((prev) => {
			let contain = false,
				isOneQuantity = false
			for (let product of prev.values()) {
				if (product.id == id) contain = true
				if (product.quantity == 1) isOneQuantity = true
			}
			if (contain)
				if (isOneQuantity) return prev.filter((product) => product.id != id)
				else
					return prev.map((product) =>
						product.id == id
							? { ...product, quantity: product.quantity - 1 }
							: product
					)
			else return prev
		})
		setTimeout(() => setLoading(false), 500)
	}
	
	const deleteFromCart = (id: number) => {
		setLoading(true)
		setProducts(prev => {
			const product = prev.find(product => product.id)
			if (!product) return prev
			return prev.filter(product => product.id !== id)
		})
		setTimeout(() => setLoading(false), 500)
	}

	return (
		<CartContext.Provider
			value={{
				products,
				addToCart,
				minusCartQuantity,
				loading,
				setLoading,
				deleteFromCart
			}}
		>
			{children}
		</CartContext.Provider>
	)
}
