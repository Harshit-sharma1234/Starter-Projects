import { useState } from "react";
import Counter from "./master/Counter/Counter";
import TodoList from "./master/TodoList/TodoList";
import WeatherApp from "./master/WeatherApp/WeatherApp";
import GitHubSearch from "./master/GitHubSearch/GitHubSearch";
import QuizApp from "./master/QuizApp/QuizApp";
import ExpenseTracker from "./master/ExpenseTracker/ExpenseTracker";
import MovieSearch from "./master/MovieSearch/MovieSearch";
import AuthUI from "./master/AuthUI/AuthUI";
import KanbanBoard from "./master/KanbanBoard/KanbanBoard";
import ChatUI from "./master/ChatUI/ChatUI";
import EcommerceCart from "./master/EcommerceCart/EcommerceCart";

const projects = [
  { id: "counter", name: "Original Counter", Component: Counter },
  { id: "todo", name: "Todo List", Component: TodoList },
  { id: "weather", name: "Weather App", Component: WeatherApp },
  { id: "github", name: "GitHub Search", Component: GitHubSearch },
  { id: "quiz", name: "Quiz App", Component: QuizApp },
  { id: "expense", name: "Expense Tracker", Component: ExpenseTracker },
  { id: "movie", name: "Movie Search", Component: MovieSearch },
  { id: "auth", name: "Auth UI", Component: AuthUI },
  { id: "kanban", name: "Kanban Board", Component: KanbanBoard },
  { id: "chat", name: "Chat UI", Component: ChatUI },
  { id: "cart", name: "E-commerce Cart", Component: EcommerceCart },
];

export default function App() {
  const [activeProject, setActiveProject] = useState(projects[0].id);
  const CurrentComponent = projects.find((p) => p.id === activeProject)?.Component || projects[0].Component;

  return (
    <div className="flex h-screen bg-[#0c111b]">
      <aside className="w-64 bg-[#111827] border-r border-white/[0.06] p-6 flex flex-col">
        <h1 className="text-lg font-extrabold text-white/90 tracking-tight mb-8">Projects</h1>
        <div className="space-y-1 flex-1">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => setActiveProject(project.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeProject === project.id
                  ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/10"
                  : "text-white/40 hover:bg-white/[0.04] hover:text-white/60 border border-transparent"
              }`}
            >
              {project.name}
            </button>
          ))}
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <div className="bg-[#111827]/60 backdrop-blur-sm rounded-3xl border border-white/[0.04] p-8 min-h-full">
          <CurrentComponent />
        </div>
      </main>
    </div>
  );
}
