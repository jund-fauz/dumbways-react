import { MovieCard } from '@/components/MovieCard'
import { Input } from '@/components/ui/input'
import { useDebounce } from '@/utils/debounce'
import { useEffect, useState } from 'react'
import { Outlet, useParams } from 'react-router-dom'

export type MovieData = {
	page: number
	results: Array<Movie>
	total_pages: number
	total_results: number
}

export type Movie = {
	id: number
	title: string
	overview: string
	poster_path: string
	vote_average: number
	status_code: number
}

export function Movies() {
	const BASE_URL = import.meta.env.VITE_BASE_URL
	const API_KEY = import.meta.env.VITE_MOVIE_API_KEY
	const { movieId } = useParams()
	const [input, setInput] = useState('')
	const debouncedInput = useDebounce(input, 1000)
	const [data, setData] = useState<MovieData | null>(null)
	const [loading, setLoading] = useState(false)

	useEffect(() => {
		setLoading(true)
		if (debouncedInput) {
			fetch(`${BASE_URL}search/movie?query=${debouncedInput}`, {
				headers: {
					Authorization: `Bearer ${API_KEY}`,
				},
			})
				.then((res) => res.json())
				.then((data) => {
					setData(data)
					setLoading(false)
				})
		} else {
			fetch(`${BASE_URL}discover/movie`, {
				headers: {
					Authorization: `Bearer ${API_KEY}`,
				},
			})
				.then((res) => res.json())
				.then((data) => {
					setData(data)
					setLoading(false)
				})
		}
	}, [debouncedInput])

	return (
		<>
			{!movieId ? (
				<>
					<Input
						className='mb-5 w-72 sm:mb-4 md:mb-2'
						type='text'
						placeholder='Cari produk...'
						value={input}
						onChange={(e) => setInput(e.target.value)}
					/>
					<div className={`grid ${!loading && data !== null && data?.total_results > 0 ? 'lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 grid-cols-2' : 'mt-2'} md:gap-4 sm:gap-3 place-items-center px-4`}>
						{loading ? (
							<p className='mb-2'>Loading...</p>
						) : data?.total_results > 0 || data === null ? (
							data?.results.map((product) => (
								<MovieCard
									key={product.id}
									id={product.id}
									name={product.title}
									rating={product.vote_average}
									image={product.poster_path}
								/>
							))
						) : (
							<p>Film dengan '{debouncedInput}' tidak ditemukan</p>
						)}
					</div>
				</>
			) : (
				<Outlet />
			)}
		</>
	)
}
