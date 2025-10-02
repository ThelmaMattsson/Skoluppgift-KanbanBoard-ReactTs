import { useNavigate, useParams } from "react-router-dom"
import { useTodoContext } from "../context/TodoContext";
import TodoCard from "./TodoCard";


const ColumnPage = () => {
    const {id} = useParams<{id: string}>();
    const {columns, todos} = useTodoContext();
    const navigate = useNavigate();

    const column = columns.find((c) => c.id === id);
    const todosInColumn = todos.filter((t) => t.columnId === id);

    if(!column){
        return <div className="p-4 text-center">Kolumnen hittades inte</div>
    }

    return (
        <div className="min-h-screen bg-gradient-to-r from-yellow-100 to-pink-100 p-6 max-w-7xl mx-auto font-light">
            <button
                onClick={() => navigate("/")}
                className="text-gray-600 underline hover:text-black mb-4 block"
            >
                Tillbaka
            </button>
            <h2 className="text-2xl font-lighter text-center mb-6">{column.title}</h2>
            <div className="bg-white/60 p-4 rounded-lg border border-gray-300 shadow-sm">
                {todosInColumn.length === 0 ? (
                    <p className="text-center text-gray-600">Inga kort i denna kolumn.</p>
                ) : (
                    todosInColumn.map((todo) => (
                        <TodoCard key={todo.id} todo={todo} />
                    ))
                )}
            </div>
        </div>
    );
};

export default ColumnPage;