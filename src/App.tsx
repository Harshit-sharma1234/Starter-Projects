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
    <div className="flex h-screen bg-slate-100">
      <aside className="w-64 bg-white border-r p-6">
        <h1 className="text-xl font-bold mb-8">Projects</h1>
        <div className="space-y-2">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => setActiveProject(project.id)}
              className={`w-full text-left px-4 py-2 rounded-lg transition ${
                activeProject === project.id
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-slate-100 text-slate-600"
              }`}
            >
              {project.name}
            </button>
          ))}
        </div>
      </aside>

      <main className="flex-1 p-12 overflow-auto">
        <div className="bg-white rounded-3xl shadow-sm border p-8 min-h-full">
          <CurrentComponent />
        </div>
      </main>
    </div>
  );
}
