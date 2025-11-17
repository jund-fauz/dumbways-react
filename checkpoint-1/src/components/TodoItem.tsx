import { useTodo } from "@/hooks/useTodo";
import { Todo } from "@/types/Todo";
import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export function TodoItem({ todo }: { todo: Todo }) {
    const { updateTodo, deleteTodo, toggleComplete, loading } = useTodo()
    const [isEditing, setIsEditing] = useState(false)
    const [text, setText] = useState(todo.text)

    const handleUpdate = () => {
        updateTodo(todo.id, text)
        setIsEditing(false)
    }
    
    return (
			<div className='flex items-center justify-center gap-5 mt-8'>
				<input
					type='checkbox'
					checked={todo.completed}
					onChange={() => toggleComplete(todo.id)}
				/>
				{isEditing ? (
					<>
						<Input
							className='border'
							value={text}
							onChange={(e) => setText(e.target.value)}
							disabled={loading}
						/>
						<Button onClick={handleUpdate} disabled={loading}></Button>
					</>
				) : (
					<>
                        <span className={todo.completed ? 'line-through' : 'no-underline'}>{todo.text}</span>
                        <Button onClick={() => setIsEditing(true)} disabled={loading}>Edit</Button>
					</>
            )}
            <Button onClick={() => deleteTodo(todo.id)} disabled={loading}>Delete</Button>
			</div>
		)
}