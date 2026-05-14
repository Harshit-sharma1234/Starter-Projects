import { useState } from "react";

/* ── Types ── */
interface Task {
  id: number;
  text: string;
  isCompleted: boolean;
  priority: "high" | "medium" | "low";
  createdAt: number;
}

type FilterType = "all" | "active" | "completed";

/* ── Inline Icons ── */
const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </svg>
);

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  </svg>
);

const SaveIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  /* ── CRUD ── */
  function handleAddTask() {
    if (!task.trim()) return;
    const newTask: Task = {
      id: Date.now(),
      text: task,
      isCompleted: false,
      priority,
      createdAt: Date.now(),
    };
    setTasks([newTask, ...tasks]);
    setTask("");
    setPriority("medium");
  }

  function handleDeleteTask(id: number) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function handleToggleDone(id: number) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t)));
  }

  function startEditing(item: Task) {
    setEditingId(item.id);
    setEditText(item.text);
  }

  function saveEdit(id: number) {
    if (!editText.trim()) return;
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: editText } : t)));
    setEditingId(null);
    setEditText("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    handleAddTask();
  }

  /* ── Derived ── */
  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.isCompleted;
    if (filter === "completed") return t.isCompleted;
    return true;
  });

  const completedCount = tasks.filter((t) => t.isCompleted).length;
  const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  /* ── Priority config ── */
  const priorityConfig = {
    high: { label: "High", dot: "bg-rose-400", badge: "bg-rose-500/10 text-rose-400 border-rose-500/10" },
    medium: { label: "Med", dot: "bg-amber-400", badge: "bg-amber-500/10 text-amber-400 border-amber-500/10" },
    low: { label: "Low", dot: "bg-sky-400", badge: "bg-sky-500/10 text-sky-400 border-sky-500/10" },
  };

  return (
    <div className="flex items-start justify-center py-6 font-[system-ui]">
      <div className="w-full max-w-lg">

        {/* ── Header ── */}
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Tasks</h2>
            <p className="text-white/25 text-sm mt-0.5">
              {tasks.length === 0 ? "No tasks yet" : `${completedCount} of ${tasks.length} completed`}
            </p>
          </div>
          {tasks.length > 0 && (
            <div className="flex items-center gap-3">
              <div className="w-24 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <span className="text-emerald-400/70 text-xs font-bold tabular-nums">{Math.round(progress)}%</span>
            </div>
          )}
        </div>

        {/* ── Input Card ── */}
        <form onSubmit={handleSubmit} className="mb-5">
          <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-white/[0.06] shadow-lg overflow-hidden">
            <div className="flex items-center">
              <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                className="flex-1 bg-transparent px-5 py-4 text-white/90 placeholder-white/20 focus:outline-none text-[15px]"
                placeholder="What needs to be done?"
              />

              {/* Priority selector (inline dots) */}
              <div className="flex items-center gap-1.5 pr-2">
                {(["low", "medium", "high"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    title={priorityConfig[p].label}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${priorityConfig[p].dot} ${
                      priority === p ? "scale-125 ring-2 ring-offset-1 ring-offset-slate-800 ring-white/20" : "opacity-30 hover:opacity-60"
                    }`}
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={!task.trim()}
                className="m-1.5 p-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl hover:from-indigo-400 hover:to-purple-400 active:scale-95 transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20"
              >
                <PlusIcon />
              </button>
            </div>
          </div>
        </form>

        {/* ── Filters ── */}
        {tasks.length > 0 && (
          <div className="flex items-center gap-1 mb-4">
            {(["all", "active", "completed"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  filter === f
                    ? "bg-white/[0.08] text-white/70"
                    : "text-white/20 hover:text-white/40 hover:bg-white/[0.03]"
                }`}
              >
                {f}
                {f === "all" && <span className="ml-1 text-white/15">{tasks.length}</span>}
                {f === "active" && <span className="ml-1 text-white/15">{tasks.length - completedCount}</span>}
                {f === "completed" && <span className="ml-1 text-white/15">{completedCount}</span>}
              </button>
            ))}
          </div>
        )}

        {/* ── Task List ── */}
        <div className="space-y-2">
          {filteredTasks.map((item) => (
            <div
              key={item.id}
              className={`group flex items-center gap-3 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/[0.04] px-4 py-3.5 hover:border-white/[0.08] hover:bg-slate-800/70 transition-all duration-200 ${
                item.isCompleted ? "opacity-50" : ""
              }`}
            >
              {/* Checkbox */}
              <button
                onClick={() => handleToggleDone(item.id)}
                className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
                  item.isCompleted
                    ? "bg-emerald-500 border-emerald-500 text-white"
                    : "border-white/10 hover:border-indigo-400/50"
                }`}
              >
                {item.isCompleted && <CheckIcon />}
              </button>

              {/* Task content */}
              <div className="flex-1 min-w-0">
                {editingId === item.id ? (
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={() => saveEdit(item.id)}
                    onKeyDown={(e) => e.key === "Enter" && saveEdit(item.id)}
                    className="w-full bg-transparent border-b border-indigo-400/40 outline-none text-white/90 text-sm py-0.5"
                    autoFocus
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm truncate transition-all ${
                        item.isCompleted ? "line-through text-white/30" : "text-white/80 font-medium"
                      }`}
                    >
                      {item.text}
                    </span>
                    <span className={`shrink-0 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-md border font-bold ${priorityConfig[item.priority].badge}`}>
                      {priorityConfig[item.priority].label}
                    </span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0">
                <button
                  onClick={() => (editingId === item.id ? saveEdit(item.id) : startEditing(item))}
                  className="p-1.5 rounded-lg text-white/20 hover:text-indigo-400 hover:bg-white/[0.04] transition-all"
                >
                  {editingId === item.id ? <SaveIcon /> : <EditIcon />}
                </button>
                <button
                  onClick={() => handleDeleteTask(item.id)}
                  className="p-1.5 rounded-lg text-white/20 hover:text-rose-400 hover:bg-white/[0.04] transition-all"
                >
                  <TrashIcon />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ── Empty State ── */}
        {tasks.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-white/[0.03] border border-white/[0.04] flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/15">
                <path d="M12 20h9" />
                <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
              </svg>
            </div>
            <p className="text-white/20 text-sm font-medium">Add your first task above</p>
            <p className="text-white/10 text-xs mt-1">Use the colored dots to set priority</p>
          </div>
        )}

        {/* ── Empty filter state ── */}
        {tasks.length > 0 && filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-white/20 text-sm font-medium">
              No {filter} tasks
            </p>
          </div>
        )}

      </div>
    </div>
  );
}