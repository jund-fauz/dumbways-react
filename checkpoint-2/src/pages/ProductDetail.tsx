import { useCart } from '@/hooks/useCart'
import { BaggageClaim, Minus, Plus, ShoppingCart } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export function ProductDetail() {
	const { productId } = useParams()
	const [data, setData] = useState<Product>()
	const {loading, setLoading} = useCart()
	const { products, addToCart, minusCartQuantity, deleteFromCart } = useCart()
	const [quantity, setQuantity] = useState(0)
	const [inCart, setInCart] = useState(false)

	useEffect(() => {
		if (products.length > 0){
			const product = products.find(
				(product) => product.id == Number(productId)
			)
			if (product) {
				setInCart(true)
				setQuantity(product.quantity)
			}
		}
		else {
			setInCart(false)
			setQuantity(0)
				}
		console.log(products)
	}, [products])

	useEffect(() => {
		setLoading(true)
		fetch(`https://dummyjson.com/products/${productId}`)
			.then((res) => res.json())
			.then((product) => {
				setData(product)
				setLoading(false)
			})
	}, [])

	return (
		<>
			{loading && <p className='mt-10'>Loading...</p>}
			{data ? (
				<div className='flex flex-col items-center gap-2'>
					<img
						src={data.images[0]}
						alt={data.title}
						className='w-52 rounded-xl'
					/>
					<h1 className='font-bold'>{data.title}</h1>
					<p className='font-bold text-green-600'>${data.price}</p>
					{inCart ? (
						<div className='flex gap-1'>
							<BaggageClaim
								className='hover:cursor-pointer'
								onClick={() => deleteFromCart(Number(productId))}
							/>
							<Minus
								className='hover:cursor-pointer'
								onClick={() => minusCartQuantity(Number(productId))}
							/>
							<p>{quantity}</p>
							<Plus
								className='hover:cursor-pointer'
								onClick={() => addToCart(Number(productId))}
							/>
						</div>
					) : (
						<ShoppingCart
							className='hover:cursor-pointer'
							onClick={() => addToCart(Number(productId))}
						/>
					)}
					<p className='max-w-96'>{data.description}</p>
				</div>
			) : !loading && (
				<h1>Produk tidak ditemukan</h1>
			)}
		</>
	)
}

export interface Product {
	id: number
	title: string
	images: Array<string>
	price: number
	description: string
}
