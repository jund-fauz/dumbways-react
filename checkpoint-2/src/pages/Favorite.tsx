import { MovieCard } from '@/components/MovieCard'
import { useContextValue } from '@/hooks/useContextValue'
import { useEffect, useState } from 'react'
import { Movie } from './Movies'

export function Favorite() {
	const BASE_URL = import.meta.env.VITE_BASE_URL
	const API_KEY = import.meta.env.VITE_MOVIE_API_KEY
	const { favorites } = useContextValue()
	const [movies, setMovies] = useState<Array<Movie>>([])
	const [loading, setLoading] = useState(false)

	useEffect(() => {
		if (!favorites || favorites.length === 0) {
			setMovies([])
			return
		}

		let cancelled = false

		setLoading(true)
		const fetchFavorites = async () => {
			try {
				const results = await Promise.all(
					favorites.map((id) =>
						fetch(`${BASE_URL}movie/${id}`, {
							headers: { Authorization: `Bearer ${API_KEY}` },
						}).then((res) => res.json())
					)
				)
				if (!cancelled) setMovies(results)
			} catch (err) {
				console.error('Failed fetching favorite movies', err)
			} finally {
				setLoading(false)
			}
		}

		fetchFavorites()

		return () => {
			cancelled = true
		}
	}, [favorites])

	return (
		<div className='flex flex-wrap justify-center md:gap-4 sm:gap-3'>
			{movies.length > 0 ? (
				movies.map((movie) => (
					<MovieCard
						key={movie.id}
						id={movie.id}
						name={movie.title}
						image={movie.poster_path}
						rating={movie.vote_average}
					/>
				))
			) : loading ? (
				<p>Loading...</p>
			) : (
				<p>Tidak ada film yang dijadikan favorit</p>
			)}
		</div>
	)
}
