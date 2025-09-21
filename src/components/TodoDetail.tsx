import { useTodoContext } from "../context/TodoContext";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

const TodoDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { getTodoById, editTodo, deleteTodo } = useTodoContext();

    const todo = getTodoById(id!);
    const [title, setTitle] = useState(todo?.title || "");
    const [description, setDescription] = useState(todo?.description || "");

    const handleSave = () => {
        if (id) {
        editTodo(id, title, description);
        navigate("/");
        }
    };

    const handleDelete = () => {
        if (id) {
            deleteTodo(id);
            navigate("/");
        }
    };

    if (!todo) return null;

    return (
        <div className="min-h-screen bg-gradient-to-r from-yellow-100 to-pink-100  max-w-3xl mx-auto p-6">
            <h2 className="text-center text-2xl font-light mb-6">Mer info om {todo.title}</h2>
            <div className="mb-4">
                <label className="block mb-1 font-light">Titel</label>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="bg-white/50 border border-gray-300 p-2 rounded-md w-full sm:w-[300px] focus:outline-none focus:ring-pink-300 focus:ring-2 focus:border-pink-300"
                />
            </div>
            <div className="mb-4">
                <label className="block mb-1 font-light">Beskrivning</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={5}
                    className="bg-white/50 w-full border border-gray-300 p-2 rounded-md sm:w-[300px]  focus:outline-none focus:ring-pink-300 focus:ring-2 focus:border-pink-300"
                />
            </div>
            <div className="flex flex-col sm:flex-grow gap-4 mt-6">
                <button onClick={handleSave} className="bg-pink-300 text-white px-4 py-2 rounded-md hover:bg-pink-200 transition">
                    Spara
                </button>
                <button onClick={handleDelete} className="bg-pink-300 text-white border border-white px-4 py-2 rounded-md hover:bg-pink-200 transition">
                    Radera
                </button>
                <button onClick={() => navigate("/")} className="ml-auto text-gray-600 underline hover:text-black">
                    Tillbaka
                </button>
            </div>
        </div>
    );
};

export default TodoDetail;