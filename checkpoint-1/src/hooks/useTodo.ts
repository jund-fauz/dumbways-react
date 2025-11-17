import { TodoContext } from "@/context/TodoContext";
import { useContext } from "react";

export function useTodo() {
    const context = useContext(TodoContext)
    if (!context) throw new Error('useTodo must be used within an Provider')
    return context
}