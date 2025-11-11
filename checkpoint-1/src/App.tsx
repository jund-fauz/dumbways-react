import './App.css'
import { ToDoList } from './components/ToDoList'

function App() {
  const toDoList = ['Learn TypeScript', 'Build a React App', 'Deploy the App']

	return (
		<>
      <h1>To-Do List</h1>
      <ToDoList items={toDoList} />
		</>
	)
}

export default App
