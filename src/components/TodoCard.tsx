import type { Todo } from "../types/kanban";
import { useNavigate } from "react-router-dom";
import { CSS } from "@dnd-kit/utilities";
import type { CSSProperties } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { useRef } from "react";

interface TodoCardProps {
    todo: Todo;
    dragOverlay?: boolean;
    isActive?: boolean;
}

const TodoCard = ({ todo, isActive,dragOverlay }: TodoCardProps) => {
    const navigate = useNavigate();
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: todo.id });

    const wasDragging = useRef(false);

    const style: CSSProperties = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const handlePointerDown = (event: React.PointerEvent) => {
        wasDragging.current = false;
        listeners.onPointerDown?.(event); 
    };

    const handlePointerMove = () => {
        wasDragging.current = true;
    };

    const handlePointerUp = () => {
        if (!wasDragging.current) {
            navigate(`/todo/${todo.id}`);
        }
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className={`${isActive ? "border-pink-300 border-2" : "border border-gray-300"}
            bg-white p-4 mb-2 rounded-md
            ${dragOverlay ? "cursor-default" : "cursor-pointer"}
            select-none shadow-sm hover:shadow-md transition-shadow`}
        >
            <h3 className="text-lg ">{todo.title}</h3>
        </div>
    );
};

export default TodoCard;
