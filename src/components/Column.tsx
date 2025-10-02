import type {Column as ColumnType} from "../types/kanban";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import TodoCard from "./TodoCard";
import { useTodoContext } from "../context/TodoContext";
import { Link } from "react-router-dom";

interface ColumnProps {
    column: ColumnType;
    activeTodoId: string | null;
}

const Column = ({column, activeTodoId}: ColumnProps) => {
    const {todos} = useTodoContext();
    const todoInColumn = todos.filter((todo) => todo.columnId === column.id);

    const {setNodeRef, isOver} = useDroppable({
        id: column.id,
    });
    return (
        <div 
            ref={setNodeRef} 
            className={`flex flex-col bg-white/60 p-4 rounded-lg min-h-[200px] w-full sm:w-[300px] border ${isOver ? "bg-gray-200" : "bg-white"} border-gray-300 transition-colors duration-200`} 
        >
            <h2 className="text-center text-xl font-light mb-4">
                <Link to={`/column/${column.id}`} className="hover:underline hover:text-pink-500 transition">
                    {column.title}
                </Link>
            </h2>
            <SortableContext
                items={todoInColumn.map((todo) => todo.id)}
                strategy={verticalListSortingStrategy}
            >
                {todoInColumn.map((todo) => (
                    <TodoCard key={todo.id} todo={todo} isActive={todo.id === activeTodoId} />
                ))}
            </SortableContext>
        </div>
    );
};

export default Column;
