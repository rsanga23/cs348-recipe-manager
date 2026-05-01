import { useEffect, useState } from "react";
import type { Recipe } from "../api/recipes";
import { fetchRecipes, deleteRecipe } from "../api/recipes";
import RecipeTable from "../components/RecipeTable";
import RecipeForm from "../components/RecipeForm";

export default function RecipeListPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Recipe | null>(null);

  async function load() {
    setLoading(true);
    try {
      setRecipes(await fetchRecipes());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function handleEdit(recipe: Recipe) {
    setEditId(recipe.id);
    setShowForm(true);
  }

  function handleAdd() {
    setEditId(null);
    setShowForm(true);
  }

  function handleSaved() {
    setShowForm(false);
    setEditId(null);
    load();
  }

  function handleCancel() {
    setShowForm(false);
    setEditId(null);
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteRecipe(deleteTarget.id);
      setDeleteTarget(null);
      load();
    } catch {
      alert("Failed to delete recipe.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Recipes</h1>
        {!showForm && (
          <button
            onClick={handleAdd}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium cursor-pointer"
          >
            + Add Recipe
          </button>
        )}
      </div>

      {showForm && (
        <RecipeForm editId={editId} onSaved={handleSaved} onCancel={handleCancel} />
      )}

      {loading ? (
        <p className="text-gray-500 text-center py-8">Loading...</p>
      ) : (
        <div className="bg-white rounded-lg shadow">
          <RecipeTable recipes={recipes} onEdit={handleEdit} onDelete={setDeleteTarget} />
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Recipe</h3>
            <p className="text-gray-600 mb-4">
              Are you sure you want to delete <strong>{deleteTarget.title}</strong>? This
              action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
