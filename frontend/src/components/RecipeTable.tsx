import type { Recipe } from "../api/recipes";

interface Props {
  recipes: Recipe[];
  onEdit: (recipe: Recipe) => void;
  onDelete: (recipe: Recipe) => void;
}

export default function RecipeTable({ recipes, onEdit, onDelete }: Props) {
  if (recipes.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        No recipes found. Add one to get started!
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {["Title", "Cuisine", "Prep (min)", "Cook (min)", "Servings", "Difficulty", "Date Added", "Actions"].map(
              (h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  {h}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {recipes.map((r) => (
            <tr key={r.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-900">{r.title}</td>
              <td className="px-4 py-3 text-gray-700">{r.cuisine_name}</td>
              <td className="px-4 py-3 text-gray-700">{r.prep_time}</td>
              <td className="px-4 py-3 text-gray-700">{r.cook_time}</td>
              <td className="px-4 py-3 text-gray-700">{r.servings}</td>
              <td className="px-4 py-3">
                <span
                  className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                    r.difficulty === "Easy"
                      ? "bg-green-100 text-green-800"
                      : r.difficulty === "Medium"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {r.difficulty}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-700">{r.date_added}</td>
              <td className="px-4 py-3 space-x-2">
                <button
                  onClick={() => onEdit(r)}
                  className="text-indigo-600 hover:text-indigo-900 font-medium text-sm cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(r)}
                  className="text-red-600 hover:text-red-900 font-medium text-sm cursor-pointer"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
