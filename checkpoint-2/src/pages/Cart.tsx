import { ProductCard } from '@/components/ProductCard'
import { useCart } from '@/hooks/useCart'
import { useEffect, useState } from 'react'
import { Product } from './ProductDetail'

export function Cart() {
	const { products, loading, setLoading } = useCart()
	const [datas, setDatas] = useState<Product[]>([])

	useEffect(() => {
		if (products.length > 0) {
			setLoading(true)
			Promise.all(
				products.map((product) =>
					fetch(`https://dummyjson.com/products/${product.id}`).then((res) =>
						res.json()
					)
				)
			)
				.then((data) => setDatas(data))
				.finally(() => setLoading(false))
		} else setDatas([])
	}, [products])

	return (
		<>
			{loading && <p className='mb-2'>Loading...</p>}
			<div className='flex flex-wrap items-center justify-center gap-4 px-4'>
				{products.length > 0
					? datas.map((product) => (
							<ProductCard
								key={product.id}
								id={product.id}
								image={product.images[0]}
								name={product.title}
								price={product.price}
							/>
					  ))
					: !loading && <p>Tidak ada produk dalam cart</p>}
			</div>
		</>
	)
}
