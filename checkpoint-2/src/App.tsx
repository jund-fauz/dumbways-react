import { useEffect, useState } from 'react'
import './App.css'
import { ProductCard } from './components/ProductCard'

function App() {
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
			<input
				type='text'
				placeholder='Cari produk...'
				value={input}
				onChange={(e) => setInput(e.target.value)}
			/>
			{loading && <p>Loading...</p>}
			<div className='main'>
				{data.length > 0 ? (
					data.map((product) => (
						<ProductCard
							key={product.id}
							name={product.title}
							price={product.price}
							image={product.images[0]}
						/>
					))
				) : (
					<p>Produk dengan '{debouncedInput}' tidak ditemukan</p>
				)}
			</div>
		</>
	)
}

export default App

function useDebounce(value: string, delay: number) {
	const [debouncedValue, setDebouncedValue] = useState(value)

	useEffect(() => {
		const handler = setTimeout(() => {
			setDebouncedValue(value)
		}, delay)

		return () => {
			clearTimeout(handler)
		}
	}, [value, delay])

	return debouncedValue
}
