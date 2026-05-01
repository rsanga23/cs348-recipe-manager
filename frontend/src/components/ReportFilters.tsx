import { useEffect, useState } from "react";
import type { Cuisine, Ingredient } from "../api/lookups";
import { fetchCuisines, fetchIngredients } from "../api/lookups";

export interface FilterValues {
  cuisine_id: string;
  difficulty: string;
  min_prep: string;
  max_prep: string;
  min_cook: string;
  max_cook: string;
  ingredient_id: string;
}

const EMPTY_FILTERS: FilterValues = {
  cuisine_id: "",
  difficulty: "",
  min_prep: "",
  max_prep: "",
  min_cook: "",
  max_cook: "",
  ingredient_id: "",
};

interface Props {
  onSearch: (filters: Record<string, string | number>) => void;
}

export default function ReportFilters({ onSearch }: Props) {
  const [cuisines, setCuisines] = useState<Cuisine[]>([]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [filters, setFilters] = useState<FilterValues>(EMPTY_FILTERS);

  useEffect(() => {
    Promise.all([fetchCuisines(), fetchIngredients()]).then(([c, i]) => {
      setCuisines(c);
      setIngredients(i);
    });
  }, []);

  function set(field: keyof FilterValues, value: string) {
    setFilters((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params: Record<string, string | number> = {};
    for (const [k, v] of Object.entries(filters)) {
      if (v !== "") params[k] = v;
    }
    onSearch(params);
  }

  function handleReset() {
    setFilters(EMPTY_FILTERS);
    onSearch({});
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
      <h2 className="text-lg font-bold text-gray-900">Filter Recipes</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Cuisine</label>
          <select
            value={filters.cuisine_id}
            onChange={(e) => set("cuisine_id", e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Cuisines</option>
            {cuisines.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
          <select
            value={filters.difficulty}
            onChange={(e) => set("difficulty", e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ingredient</label>
          <select
            value={filters.ingredient_id}
            onChange={(e) => set("ingredient_id", e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Any</option>
            {ingredients.map((i) => (
              <option key={i.id} value={i.id}>
                {i.name} ({i.category})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Min Prep (min)</label>
          <input
            type="number"
            min="0"
            value={filters.min_prep}
            onChange={(e) => set("min_prep", e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Max Prep (min)</label>
          <input
            type="number"
            min="0"
            value={filters.max_prep}
            onChange={(e) => set("max_prep", e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Min Cook (min)</label>
          <input
            type="number"
            min="0"
            value={filters.min_cook}
            onChange={(e) => set("min_cook", e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Max Cook (min)</label>
          <input
            type="number"
            min="0"
            value={filters.max_cook}
            onChange={(e) => set("max_cook", e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium cursor-pointer"
        >
          Generate Report
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-sm font-medium cursor-pointer"
        >
          Reset Filters
        </button>
      </div>
    </form>
  );
}
