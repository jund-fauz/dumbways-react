import { ToDo } from './ToDo'

export function ToDoList({ items }: { items: string[] }) {
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
			{items.map((item, index) => (
				<ToDo index={index} item={item} />
			))}
		</div>
	)
}
