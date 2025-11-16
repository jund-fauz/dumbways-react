import { Link } from 'react-router-dom'
import { Button } from './ui/button'
import { useContextValue } from '@/hooks/useContextValue'

export function Header() {
	const { token, logout } = useContextValue()
	return (
		<div className='flex justify-between pb-5 mb-5 border-b sm:mb-6 pe-5'>
			<Button variant='outline' asChild>
				<Link to='/'>Home</Link>
			</Button>
			{!token ? (
				<Button variant='outline' asChild>
					<Link to='/login'>Login</Link>
				</Button>
			) : (
				<div className='flex gap-4'>
					<Button variant='outline' asChild>
						<Link to='/favorite'>Favorite</Link>
					</Button>
					<Button className='hover:cursor-pointer' onClick={logout}>
						Logout
					</Button>
				</div>
			)}
		</div>
	)
}
