import { useState } from "react";

export default function TodoApp() {
  const [task, settask] = useState("");
  const [addtask, setaddtask] = useState([]);

  const [priority, setPriority] = useState("medium");

  function handleAddtask() {
    if (!task.trim()) return;
    const newTask = {
      id: Date.now(),
      text: task,
      isCompleted: false,
      priority: priority
    };

    setaddtask([...addtask, newTask]);
    settask("");
    setPriority("medium");
  }

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  function handleDeleteTask(id) {
    setaddtask(addtask.filter((task) => task.id !== id));
  }

  function handleToggleDone(id) {
    setaddtask(
      addtask.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  }

  function startEditing(item) {
    setEditingId(item.id);
    setEditText(item.text);
  }

  function saveEdit(id) {
    setaddtask(
      addtask.map((task) =>
        task.id === id ? { ...task, text: editText } : task
      )
    );
    setEditingId(null);
    setEditText("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    handleAddtask();
  }

  const priorityColors = {
    high: "bg-rose-100 text-rose-600 border-rose-200",
    medium: "bg-amber-100 text-amber-600 border-amber-200",
    low: "bg-sky-100 text-sky-600 border-sky-200",
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-slate-800">Todo List</h2>
      
      <form onSubmit={handleSubmit} className="space-y-3 mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={task}
            onChange={(e) => settask(e.target.value)}
            className="border p-2 rounded-xl flex-1 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            placeholder="Add a new task..."
          />
          <select 
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border p-2 rounded-xl bg-white text-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none transition cursor-pointer"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button 
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700 transition font-medium"
          >
            Add
          </button>
        </div>
      </form>

      <ul className="space-y-3">
        {addtask.map((item) => (
          <li 
            key={item.id} 
            className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 group hover:border-indigo-200 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-4 flex-1">
              <button 
                onClick={() => handleToggleDone(item.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition shrink-0 ${
                  item.isCompleted 
                    ? "bg-emerald-500 border-emerald-500 text-white" 
                    : "border-slate-200 hover:border-indigo-400"
                }`}
              >
                {item.isCompleted && <span className="text-xs">✓</span>}
              </button>
              
              <div className="flex flex-col gap-1 flex-1">
                {editingId === item.id ? (
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={() => saveEdit(item.id)}
                    onKeyDown={(e) => e.key === 'Enter' && saveEdit(item.id)}
                    className="border-b-2 border-indigo-500 bg-transparent outline-none text-slate-700 font-medium py-1"
                    autoFocus
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <span className={`transition-all ${item.isCompleted ? "line-through text-slate-400" : "text-slate-700 font-semibold"}`}>
                      {item.text}
                    </span>
                    <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border font-bold ${priorityColors[item.priority]}`}>
                      {item.priority}
                    </span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => editingId === item.id ? saveEdit(item.id) : startEditing(item)}
                className="text-slate-400 hover:text-indigo-600 p-2 transition-colors text-lg"
              >
                {editingId === item.id ? "💾" : "✎"}
              </button>
              <button 
                onClick={() => handleDeleteTask(item.id)}
                className="text-slate-400 hover:text-rose-500 p-2 transition-colors text-lg"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}