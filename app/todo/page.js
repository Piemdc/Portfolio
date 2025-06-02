"use client"

import { useState, useEffect } from 'react'

export default function TodoPage() {
    const [todos, setTodos] = useState([])
    const [inputValue, setInputValue] = useState('')
    const [isLoaded, setIsLoaded] = useState(false)

    useEffect(() => {
        const savedTodos = localStorage.getItem('todos')
        if (savedTodos) {
            setTodos(JSON.parse(savedTodos))
        }
        setIsLoaded(true)
    }, [])

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('todos', JSON.stringify(todos))
        }
    }, [todos, isLoaded])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!inputValue.trim()) return
        setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }])
        setInputValue('')
    }

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ))
    }

const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
}

const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed === b.completed) return 0
    return a.completed ? 1 : -1
})

if (!isLoaded) return null

return (
    <section className="z-10 py-[60px] min-h-screen lg:py-[120px] w-1/2 mx-auto text-primary-content relative">
        <div className="relative justify-end px-10 pt-[60px] lg:pt-0">
            <div className="text-3xl self-center lg:p-10 text-left relative uppercase">
                <h2 className="text-primary-content font-title uppercase font-bold text-5xl mb-10 lg:text-left">Todo List</h2>

                <form onSubmit={handleSubmit} className="mb-6">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            className="bg-white/80 p-2 placeholder:text-neutral w-full text-black"
                            placeholder="Add a new task"
                        />
                        <button
                            type="submit"
                            className="bg-primary text-white p-2 border border-white hover:border-accent transition-colors duration-500"
                        >
                            Add
                        </button>
                    </div>
                </form>

                <ul className="space-y-2 text-xl normal-case">
                    {sortedTodos.map(todo => (
                        <li
                            key={todo.id}
                            className={`flex items-center justify-between p-2 ${
                                todo.completed ? 'bg-white/40' : 'bg-white/80'
                            }`}
                        >
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => toggleTodo(todo.id)}
                                    className="w-4 h-4"
                                />
                                <span className={`text-black ${
                                    todo.completed ? 'line-through text-neutral' : ''
                                }`}>
                                        {todo.text}
                                    </span>
                            </label>
                            <button
                                onClick={() => deleteTodo(todo.id)}
                                className="text-secondary-focus hover:text-secondary transition-colors duration-500"
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </section>
)
}