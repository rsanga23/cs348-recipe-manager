import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import RecipeListPage from "./pages/RecipeListPage";
import ReportPage from "./pages/ReportPage";

function navClass({ isActive }: { isActive: boolean }) {
  return `px-3 py-2 rounded-md text-sm font-medium ${
    isActive
      ? "bg-indigo-700 text-white"
      : "text-indigo-100 hover:bg-indigo-600 hover:text-white"
  }`;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-indigo-800 shadow">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-6">
            <span className="text-white text-lg font-bold tracking-tight">
              Recipe Manager
            </span>
            <NavLink to="/" className={navClass} end>
              Recipes
            </NavLink>
            <NavLink to="/report" className={navClass}>
              Report
            </NavLink>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<RecipeListPage />} />
            <Route path="/report" element={<ReportPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
