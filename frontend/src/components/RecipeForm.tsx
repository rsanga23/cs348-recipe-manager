import { useEffect, useState } from "react";
import type { Cuisine, Ingredient } from "../api/lookups";
import { fetchCuisines, fetchIngredients } from "../api/lookups";
import type { RecipePayload } from "../api/recipes";
import { createRecipe, updateRecipe, fetchRecipe } from "../api/recipes";

interface IngredientRow {
  ingredient_id: number;
  quantity: string;
  unit: string;
}

interface Props {
  editId: number | null;
  onSaved: () => void;
  onCancel: () => void;
}

const DIFFICULTIES = ["Easy", "Medium", "Hard"];

export default function RecipeForm({ editId, onSaved, onCancel }: Props) {
  const [cuisines, setCuisines] = useState<Cuisine[]>([]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [prepTime, setPrepTime] = useState("");
  const [cookTime, setCookTime] = useState("");
  const [servings, setServings] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [cuisineId, setCuisineId] = useState<number | "">("");
  const [rows, setRows] = useState<IngredientRow[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([fetchCuisines(), fetchIngredients()]).then(([c, i]) => {
      setCuisines(c);
      setIngredients(i);
    });
  }, []);

  useEffect(() => {
    if (editId === null) return;
    fetchRecipe(editId).then((r) => {
      setTitle(r.title);
      setDescription(r.description ?? "");
      setPrepTime(String(r.prep_time));
      setCookTime(String(r.cook_time));
      setServings(String(r.servings));
      setDifficulty(r.difficulty);
      setCuisineId(r.cuisine_id);
      setRows(
        (r.ingredients ?? []).map((ing) => ({
          ingredient_id: ing.ingredient_id,
          quantity: String(ing.quantity),
          unit: ing.unit,
        }))
      );
    });
  }, [editId]);

  function addRow() {
    setRows([...rows, { ingredient_id: 0, quantity: "", unit: "" }]);
  }

  function removeRow(idx: number) {
    setRows(rows.filter((_, i) => i !== idx));
  }

  function updateRow(idx: number, field: keyof IngredientRow, value: string | number) {
    setRows(rows.map((r, i) => (i === idx ? { ...r, [field]: value } : r)));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!title.trim() || cuisineId === "" || !prepTime || !cookTime || !servings) {
      setError("Please fill in all required fields.");
      return;
    }

    const payload: RecipePayload = {
      title: title.trim(),
      description: description.trim() || null,
      prep_time: Number(prepTime),
      cook_time: Number(cookTime),
      servings: Number(servings),
      difficulty,
      cuisine_id: Number(cuisineId),
      ingredients: rows
        .filter((r) => r.ingredient_id > 0 && Number(r.quantity) > 0 && r.unit.trim())
        .map((r) => ({
          ingredient_id: r.ingredient_id,
          quantity: Number(r.quantity),
          unit: r.unit.trim(),
        })),
    };

    setSaving(true);
    try {
      if (editId !== null) {
        await updateRecipe(editId, payload);
      } else {
        await createRecipe(payload);
      }
      onSaved();
    } catch {
      setError("Failed to save recipe. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const usedIngredientIds = new Set(rows.map((r) => r.ingredient_id));

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        {editId !== null ? "Edit Recipe" : "Add New Recipe"}
      </h2>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cuisine *</label>
            <select
              value={cuisineId}
              onChange={(e) => setCuisineId(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Select a cuisine</option>
              {cuisines.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prep Time (min) *</label>
            <input
              type="number"
              min="0"
              value={prepTime}
              onChange={(e) => setPrepTime(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cook Time (min) *</label>
            <input
              type="number"
              min="0"
              value={cookTime}
              onChange={(e) => setCookTime(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Servings *</label>
            <input
              type="number"
              min="1"
              value={servings}
              onChange={(e) => setServings(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty *</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Ingredients */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">Ingredients</label>
            <button
              type="button"
              onClick={addRow}
              className="text-sm text-indigo-600 hover:text-indigo-800 font-medium cursor-pointer"
            >
              + Add Ingredient
            </button>
          </div>

          {rows.length === 0 && (
            <p className="text-gray-400 text-sm">No ingredients added yet.</p>
          )}

          <div className="space-y-2">
            {rows.map((row, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <select
                  value={row.ingredient_id}
                  onChange={(e) => updateRow(idx, "ingredient_id", Number(e.target.value))}
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value={0}>Select ingredient</option>
                  {ingredients
                    .filter((i) => i.id === row.ingredient_id || !usedIngredientIds.has(i.id))
                    .map((i) => (
                      <option key={i.id} value={i.id}>
                        {i.name} ({i.category})
                      </option>
                    ))}
                </select>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Qty"
                  value={row.quantity}
                  onChange={(e) => updateRow(idx, "quantity", e.target.value)}
                  className="w-24 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <input
                  type="text"
                  placeholder="Unit"
                  value={row.unit}
                  onChange={(e) => updateRow(idx, "unit", e.target.value)}
                  className="w-24 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => removeRow(idx)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
          >
            {saving ? "Saving..." : editId !== null ? "Update Recipe" : "Create Recipe"}
          </button>
        </div>
      </form>
    </div>
  );
}
