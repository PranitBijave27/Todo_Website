import { createContext, useContext } from "react"

//I expect these values/functions to exist inside my context.
export const TodoContext= createContext({
    // structure of each todo component
    todos: [
        {
            id: 1,
            todoTitle:"Todo msg",
            completed: false,
        }
    ],
    addTodo:(todoTitle)=>{},
    editTodo:(id,todoTitle)=>{},
    deleteTodo:(id)=>{},
    toggleComplete:(id)=>{}
})

//get direct access to the latest todos
export const useTodo= ()=>{
    return useContext(TodoContext);
}

export const TodoProvider= TodoContext.Provider