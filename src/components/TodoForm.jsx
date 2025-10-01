import React, { useState } from 'react'
import { useTodo } from '../context'

function TodoForm() {
  const [todo, setTodo] = useState('')
  const { addTodo } = useTodo()

  const add = (e) => {
    e.preventDefault()
    if (!todo) return
    addTodo({ todoTitle: todo, completed: false })
    setTodo('')
  }

  return (
    <form onSubmit={add} className="flex w-full">
      <input
        type="text"
        placeholder="Write Todo..."
        className="w-full border border-gray-400 rounded-l-lg px-3 py-2 outline-none bg-white/20 text-white placeholder-gray-300
                   focus:ring-2 focus:ring-green-400 transition-colors duration-200"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button
        type="submit"
        className="bg-green-600 hover:bg-green-700 transition-colors duration-200 px-4 py-2 rounded-r-lg text-white font-medium"
      >
        Add
      </button>
    </form>
  )
}

export default TodoForm
