import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Movie } from './Movies'
import { Star } from 'lucide-react'

export function MovieDetail() {
	const BASE_URL = import.meta.env.VITE_BASE_URL
	const API_KEY = import.meta.env.VITE_MOVIE_API_KEY
	const { movieId } = useParams()
	const [data, setData] = useState<Movie | null>(null)
	const [loading, setLoading] = useState(false)

	useEffect(() => {
		setLoading(true)
		fetch(`${BASE_URL}movie/${movieId}`, {
			headers: {
				Authorization: `Bearer ${API_KEY}`,
			},
		})
			.then((res) => res.json())
			.then((movie) => {
				if (!movie.status_code)
					setData(movie)
			})
			.finally(() => setLoading(false))
	}, [])

	return (
		<>
			{data ? (
				<div className='flex items-center justify-center gap-4 mt-8'>
					<div className='flex flex-col items-center gap-2'>
						<img
							src={`${import.meta.env.VITE_IMAGE_URL}${data.poster_path}`}
							alt={data.title}
							className='w-52 rounded-xl'
						/>
						<h1 className='font-bold'>{data.title}</h1>
						<p className='flex gap-1 text-gray-400'>
							<Star color='yellow' />
							{data.vote_average}
						</p>
					</div>
					<div className='max-w-2xl'>
						<p>{data.overview}</p>
					</div>
				</div>
			) : loading ? (
				<p className='mb-2'>Loading...</p>
			) : (
				<h1>Produk tidak ditemukan</h1>
			)}
		</>
	)
}
