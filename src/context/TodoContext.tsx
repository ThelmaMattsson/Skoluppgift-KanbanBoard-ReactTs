import { createContext, useContext, useState, type ReactNode } from "react";
import type { Todo, Column } from "../types/kanban";
import { v4 as uuidv4 } from "uuid";

interface TodoContextType {
    todos: Todo[];
    columns: Column[];
    addTodo: (title: string, description: string, columnId: string) => void;
    moveTodo: (todoId: string, direction: "left" | "right") => void;
    moveTodoToPosition: (todoId: string, newColumnId: string, newIndex: number) => void;
    editTodo: (todoId: string, title: string, description: string) => void;
    deleteTodo: (todoId: string) => void;
    getTodoById: (todoId: string) => Todo | undefined;
}

//skapar context som kan vara av typen TodoContextType eller undefined, init value är undefined.
const TodoContext = createContext<TodoContextType | undefined>(undefined);

const defaultColumns: Column[] = [
    {id: "todo", title: "ATT GÖRA"},
    {id: "inprogress", title: "PÅGÅENDE"},
    {id: "finished", title: "AVKLARAT"},
];

export const TodoProvider = ({ children }: {children: ReactNode}) => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [columns] = useState<Column[]>(defaultColumns);

    const addTodo = (title: string, description: string, columnId: string) => {
        const newTodo: Todo = {
            id: uuidv4(),
            title,
            description,
            columnId,
        };
        setTodos((prev) => [...prev, newTodo]);
    };

    const moveTodo = (todoId: string, direction: "left" | "right") => {
        setTodos((prev) => prev.map((todo) => {
            if (todo.id === todoId) {
                const currentIndex = columns.findIndex((c) => c.id === todo.columnId);
                const newIndex = direction === "left" ? currentIndex - 1 : currentIndex +1;
                if(newIndex >= 0 && newIndex < columns.length) {
                    return {...todo, columnId: columns[newIndex].id};
                }
            }
            return todo;
        }))
    };

    const moveTodoToPosition = (todoId: string, newColumnId: string, newIndex: number) => {
        setTodos((prev) => {
            const movingTodo = prev.find((todo)=> todo.id === todoId);
            if(!movingTodo) return prev;

            const filtered = prev.filter((todo) => todo.id !== todoId);
            const updated = {...movingTodo, columnId: newColumnId};
            const todosInNewColumn = filtered.filter((todo) => todo.columnId === newColumnId);

            const before = filtered.filter((todo) => todo.columnId !== newColumnId);
            const left = todosInNewColumn.slice(0, newIndex);
            const right = todosInNewColumn.slice(newIndex);

            return [...before, ...left, updated, ...right];
        })
    }

    const editTodo = (todoId: string, title: string, description: string) => {
        setTodos((prev) => prev.map((todo) => 
        todo.id === todoId ? {...todo, title, description} : todo));
    };
    const deleteTodo = (todoId: string) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== todoId))
    };

    const getTodoById = (todoId: string) => {
        return todos.find((todo) => todo.id === todoId);
    };

    return (
        <TodoContext.Provider
        value={{todos, columns, addTodo, moveTodo, moveTodoToPosition, editTodo, deleteTodo, getTodoById}}
        >
            { children }
        </TodoContext.Provider>
    );
};

export const useTodoContext = () => {
    const context = useContext(TodoContext);
    if(!context) throw new Error("useTodoContext måste användas inuti TaskProvider");
    return context;
}