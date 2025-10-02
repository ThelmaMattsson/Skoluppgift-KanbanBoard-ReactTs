import { DndContext, type DragEndEvent, DragOverlay } from "@dnd-kit/core"
import { useTodoContext } from "../context/TodoContext";
import Column from "./Column";
import { useState } from "react";
import TodoCard from "./TodoCard";

const KanbanPage = () => {
    const {columns, moveTodoToPosition, addTodo, todos} = useTodoContext();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [activeTodoId, setActiveTodoId] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!title.trim()) return;

        addTodo(title, description, "todo");
        setTitle("");
        setDescription("");
    }

    const handleDragEnd = (event: DragEndEvent) => {
        const {active, over} = event;
        setActiveTodoId(null);
        if(!over || active.id === over.id) return;

        const activeId = active.id.toString();
        const overId = over.id.toString();

        const activeTodo = todos.find(t => t.id === activeId);
        if(!activeTodo) return;

        const overTodo = todos.find(t => t.id === overId);
        if(overTodo) {
            const targetColumnId = overTodo.columnId;
            const todosIntargetColumn = todos.filter(t => t.columnId === targetColumnId);
            const overIndex = todosIntargetColumn.findIndex(t => t.id === overId);

            moveTodoToPosition(activeId, targetColumnId, overIndex);
            return;
        }

        const overColumn = columns.find(c => c.id === overId);
        if (overColumn){
            const todosInColumn = todos.filter(t => t.columnId === overColumn.id);
            moveTodoToPosition(activeId, overColumn.id, todosInColumn.length);
        }
    };


    return (
        <div className="min-h-screen bg-gradient-to-r from-yellow-100 to-pink-100 p-4 max-w-7xl mx-auto font-light">
            <h1 className="text-3xl mb-6 text-center">Kanban Board</h1>
            <DndContext onDragStart={(event) => setActiveTodoId(event.active.id.toString())} onDragEnd={handleDragEnd} onDragCancel={() => setActiveTodoId(null)}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center font-light">
                    {columns.map((col) => (
                        <Column key={col.id} column={col} activeTodoId={activeTodoId} />
                    ))}
                </div>
                <DragOverlay>
                    {activeTodoId ? (
                        <TodoCard
                        todo={todos.find((t) => t.id === activeTodoId) ! }
                        dragOverlay
                        />
                    ): null}
                </DragOverlay>
            </DndContext>
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                <input
                    type="text"
                    placeholder="Titel"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="border border-gray-300 p-2 rounded-md w-full sm:w-[200px] focus:outline-none focus:ring-pink-300 focus:ring-2 focus:border-pink-300"
                />
                <input
                    type="text"
                    placeholder="Beskrivning"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="border border-gray-300 p-2 rounded-md w-full sm:w-[300px]  focus:outline-none focus:ring-pink-300 focus:ring-2 focus:border-pink-300"
                />
                <button type="submit" className="bg-pink-300 text-white px-4 py-2 rounded-md hover:bg-pink-200 transition">+ Lägg till</button>
            </form>
        </div>
    );
};

export default KanbanPage;
