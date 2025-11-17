import { FormEvent, useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { useTodo } from '@/hooks/useTodo'

export function TodoForm() {
	const [text, setText] = useState('')
    const {createTodo, loading} = useTodo()

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        if (!text.trim()) return
        createTodo(text)
        setText('')
    }

	return (
		<form className='flex gap-4' onSubmit={handleSubmit}>
			<Input
				type='text'
				onChange={(e) => setText(e.target.value)}
                className='border'
                value={text}
				placeholder='Add new task...'
				disabled={loading}
			/>
			<Button type='submit' disabled={loading}>
				Add
			</Button>
		</form>
	)
}
