import { useEffect, useState } from "react";

const API = "http://localhost:5000";

function App() {
  const [todos, setTodos] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("pending");
  const [editId, setEditId] = useState(null);

  const getTodos = async () => {
    const res = await fetch(`${API}/allTodo`);
    const data = await res.json();
    setTodos(data.todos || []);
  };

 const addTodo = async () => {
  if (!name || !email || !status) return;

  if (editId !== null) {
    await fetch(`${API}/editTodo/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, status }),
    });
    setEditId(null);
  } else {
    await fetch(`${API}/addTodo`, {
      method: "POST", 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, status }),
    });
  }

  setName("");
  setEmail("");
  setStatus("pending");
  getTodos();
};


  const deleteTodo = async (id) => {
    await fetch(`${API}/deleteTodo/${id}`, { method: "DELETE" });
    getTodos();
  };

  const editTodo = (todo) => {
    setName(todo.name);
    setEmail(todo.email);
    setStatus(todo.status);
    setEditId(todo.id);
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black flex items-center justify-center px-4">
      <div className="w-full max-w-3xl rounded-2xl bg-white/5 backdrop-blur-xl border border-cyan-400/20 p-8">
        <h1 className="text-4xl font-bold text-center text-cyan-300 mb-8">
          Cyber Todo
        </h1>

        {/* INPUTS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <input
            className="bg-black/40 border border-cyan-400/30 rounded-lg px-4 py-3 text-cyan-200"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="bg-black/40 border border-cyan-400/30 rounded-lg px-4 py-3 text-cyan-200"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* STATUS DROPDOWN */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-black/40 border border-cyan-400/30 rounded-lg px-4 py-3 text-cyan-200"
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>

          <button
            onClick={addTodo}
            className="rounded-lg bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition"
          >
            {editId ? "Update Todo" : "Add Todo"}
          </button>
        </div>

        {/* LIST */}
        <div className="space-y-4">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex justify-between items-center rounded-xl bg-black/40 border border-cyan-400/20 px-6 py-4"
            >
              <div>
                <p className="text-lg font-semibold text-cyan-200">
                  {todo.name}
                </p>
                <p className="text-sm text-cyan-500">{todo.email}</p>
                <p
                  className={`text-sm ${
                    todo.status === "completed"
                      ? "text-green-400"
                      : "text-pink-400"
                  }`}
                >
                  {todo.status}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => editTodo(todo)}
                  className="px-4 py-2 rounded-lg border border-cyan-400/40 text-cyan-300"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="px-4 py-2 rounded-lg border border-pink-400/40 text-pink-300"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
