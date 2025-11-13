import { ProductCard } from '@/components/ProductCard'
import { Input } from '@/components/ui/input'
import { useDebounce } from '@/utils/debounce'
import { useEffect, useState } from 'react'
import { Outlet, useParams } from 'react-router-dom'

export function Products() {
	const { productId } = useParams()
	const [input, setInput] = useState('')
	const debouncedInput = useDebounce(input, 1000)
	const [data, setData] = useState<Array<any>>([])
	const [loading, setLoading] = useState(false)

    useEffect(() => {
            setLoading(true)
            if (debouncedInput) {
                fetch(`https://dummyjson.com/products/search?q=${debouncedInput}`)
                    .then((res) => res.json())
                    .then((data) => {
                        setData(data.products)
                        setLoading(false)
                    })
            } else {
                fetch('https://dummyjson.com/products')
                    .then((res) => res.json())
                    .then((data) => {
                        setData(data.products)
                        setLoading(false)
                    })
            }
        }, [debouncedInput])

	return (
		<>
            {!productId ? <><Input
                className='w-72 mb-2'
				type='text'
				placeholder='Cari produk...'
				value={input}
				onChange={(e) => setInput(e.target.value)}
			/>
			{loading && <p className='mb-2'>Loading...</p>}
			<div className='flex gap-4 justify-center items-center flex-wrap px-4'>
				{data.length > 0 ? (
					data.map((product) => (
						<ProductCard
                            key={product.id}
                            id={product.id}
							name={product.title}
							price={product.price}
							image={product.images[0]}
						/>
					))
				) : (
					<p>Produk dengan '{debouncedInput}' tidak ditemukan</p>
				)}
			</div></> : <Outlet />}
		</>
	)
}
