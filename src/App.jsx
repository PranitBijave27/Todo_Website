import { useState, useEffect } from 'react'
import { TodoProvider } from './context/index';
import './App.css'
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';

function App() {
  const [todoList, setTodoList] = useState([])

  const addTodo = (todo) => {
    setTodoList((prevList) => [...prevList, { id: Date.now(), ...todo }])
  }

  const editTodo = (id, updatedTodo) => {
    setTodoList((prevList) =>
      prevList.map((item) => (item.id === id ? updatedTodo : item))
    )
  }

  const deleteTodo = (id) => {
    setTodoList((prevList) => prevList.filter((item) => item.id !== id))
  }

  const toggleComplete = (id) => {
    setTodoList((prevList) =>
      prevList.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    )
  }

  // Load from localStorage
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"))
    if (savedTodos && savedTodos.length > 0) {
      setTodoList(savedTodos)
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList))
  }, [todoList])

  return (
    <TodoProvider value={{todos: todoList, addTodo, editTodo, deleteTodo, toggleComplete }}>
      
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            <TodoForm />
          </div>
          
          <div className="flex flex-wrap gap-y-3">
            {todoList.map((todo) => (
              <div key={todo.id} className="w-full">
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App
