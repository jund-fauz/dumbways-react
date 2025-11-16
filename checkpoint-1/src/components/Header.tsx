import { Link } from 'react-router-dom'
import { Button } from './ui/button'
import { useAuth } from '@/hooks/useAuth'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
	const { token, logout } = useAuth()

	return (
		<div className='w-full flex gap-4 p-4 justify-center border-b mb-8'>
			<Button asChild variant='outline'>
				<Link to='/'>Home</Link>
			</Button>
			<Button asChild variant='outline'>
				<Link to='/about'>About</Link>
			</Button>
			{token ? (
				<>
					<Button asChild variant='outline'>
						<Link to='/products'>Products</Link>
					</Button>
					<Button variant='destructive' onClick={logout}>
						Logout
					</Button>
				</>
			) : (
				<Button variant='outline' asChild>
					<Link to='/login'>Login</Link>
				</Button>
			)}
			<ThemeToggle />
		</div>
	)
}
