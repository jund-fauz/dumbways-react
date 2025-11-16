import { HeartMinus, HeartPlus, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useContextValue } from '@/hooks/useContextValue'
import { useState } from 'react'

export function MovieCard({
	id,
	name,
	rating,
	image,
}: {
	id: number
	name: string
	rating: number
	image: string
}) {
	const { favorites, addFavorites, removeFavorites } = useContextValue()
	const [favorite, setFavorite] = useState(favorites.includes(id))
	return (
		<div className='p-4 mx-auto my-4 border border-gray-300 rounded-xl max-w-52'>
			<Link to={`/${id}`} className='text-left'>
				<img
					src={`${import.meta.env.VITE_IMAGE_URL}${image}`}
					alt={name}
					className='w-full h-auto rounded-xl'
				/>
				<h2 className='mt-3 text-xl'>{name}</h2>
				<p className='flex gap-1 my-2 text-gray-400'>
					<Star color='yellow' />
					{rating}
				</p>
			</Link>
			{favorite ? (
				<HeartMinus
					className='hover:cursor-pointer'
					onClick={() => {
						if (favorite) {
							removeFavorites(id)
							setFavorite(false)
						} else {
							addFavorites(id)
							setFavorite(true)
						}
					}}
				/>
			) : (
				<HeartPlus
					className='hover:cursor-pointer'
					onClick={() => {
						if (favorite) {
							removeFavorites(id)
							setFavorite(false)
						} else {
							addFavorites(id)
							setFavorite(true)
						}
					}}
				/>
			)}
		</div>
	)
}
