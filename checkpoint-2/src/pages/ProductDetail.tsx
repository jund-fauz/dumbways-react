import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export function ProductDetail() {
	const { productId } = useParams()
	const [data, setData] = useState<Product>()
	const [loading, setLoading] = useState(false)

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
			{data ? (
				<div className='flex flex-col items-center gap-2'>
					<img
						src={data.images[0]}
						alt={data.title}
						className='w-52 rounded-xl'
					/>
					<h1 className='font-bold'>{data.title}</h1>
					<p className='text-green-600 font-bold'>${data.price}</p>
					<p className='max-w-96'>{data.description}</p>
				</div>
			) : loading ? (
				<p className='mb-2'>Loading...</p>
			) : (
				<h1>Produk tidak ditemukan</h1>
			)}
		</>
	)
}

interface Product {
	title: string
	images: Array<string>
	price: number
	description: string
}
