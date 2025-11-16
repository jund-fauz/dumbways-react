import { Button } from '@/components/ui/button'
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useContextValue } from '@/hooks/useContextValue'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function Login() {
	const { login } = useContextValue()
	const [username, setUsername] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')
	const navigate = useNavigate()

	return (
		<div className='px-10'>
			<h1 className='font-bold'>Login</h1>
			<form
				onSubmit={(e) => {
					e.preventDefault()
					if (username === 'admin' && password === 'admin123') {
						login('a_token')
						navigate('/')
					} else setError('Username atau password salah')
				}}
			>
				<FieldGroup>
					<FieldSet className='mt-2'>
						<Field>
							<FieldLabel htmlFor='username'>Username</FieldLabel>
							<Input
								id='username'
								placeholder='Username'
								type='text'
								required
								value={username}
								onChange={(e) => setUsername(e.target.value)}
							/>
						</Field>
						<Field>
							<FieldLabel htmlFor='password'>Password</FieldLabel>
							<Input
								id='password'
								placeholder='Password'
								type='password'
								required
								value={password}
								onChange={(e) => setPassword(e.target.value)}
							/>
						</Field>
						<Field>
							<Button className='hover:cursor-pointer' type='submit'>
								Login
							</Button>
						</Field>
						{error && <FieldError>{error}</FieldError>}
					</FieldSet>
				</FieldGroup>
			</form>
		</div>
	)
}
