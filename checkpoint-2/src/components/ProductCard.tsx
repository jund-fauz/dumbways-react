import { Link } from 'react-router-dom'
import { BaggageClaim, Minus, Plus, ShoppingCart } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { useEffect, useState } from 'react'

export function ProductCard({
	id,
	name,
	price,
	image,
}: {
	id: number
	name: string
	price: number
	image: string
}) {
	const { products, addToCart, minusCartQuantity, deleteFromCart } = useCart()
	const [quantity, setQuantity] = useState(0)
	const [inCart, setInCart] = useState(false)

	useEffect(() => {
		const foundProduct = products.find((product) => product.id === id)
		if (foundProduct) {
			setInCart(true)
			setQuantity(foundProduct.quantity)
		} else {
			setInCart(false)
			setQuantity(0)
		}
	}, [products, id])

	return (
		<div className='flex flex-col gap-2 p-4 mx-auto my-4 border border-gray-300 rounded-xl max-w-52'>
			<Link to={`/products/${id}`} className='flex flex-col gap-1 text-left'>
				<img src={image} alt={name} className='w-full h-auto rounded-xl' />
				<h2 className='text-xl'>{name}</h2>
				<p className='font-bold text-green-600'>${price}</p>
			</Link>
			{inCart ? (
				<div className='flex gap-1'>
					<BaggageClaim
						className='hover:cursor-pointer'
						onClick={() => deleteFromCart(id)}
					/>
					<Minus
						className='hover:cursor-pointer'
						onClick={() => minusCartQuantity(id)}
					/>
					<p>{quantity}</p>
					<Plus
						className='hover:cursor-pointer'
						onClick={() => addToCart(id)}
					/>
				</div>
			) : (
				<ShoppingCart
					className='hover:cursor-pointer'
					onClick={() => addToCart(id)}
				/>
			)}
		</div>
	)
}
