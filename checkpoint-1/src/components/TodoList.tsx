import { useTodo } from '@/hooks/useTodo'
import { TodoItem } from './TodoItem'

export function TodoList() {
	const { todos, loading } = useTodo()

	return (
		<div>
			{loading && <p className='mt-10'>Loading...</p>}
			{todos.map((todo, index) => (
				<TodoItem key={index} todo={todo} />
			))}
		</div>
	)
}
