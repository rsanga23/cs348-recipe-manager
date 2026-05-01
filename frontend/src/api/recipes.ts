import api from "./client";

export interface RecipeIngredient {
  id?: number;
  ingredient_id: number;
  ingredient_name?: string;
  quantity: number;
  unit: string;
}

export interface Recipe {
  id: number;
  title: string;
  description: string | null;
  prep_time: number;
  cook_time: number;
  servings: number;
  difficulty: string;
  date_added: string;
  cuisine_id: number;
  cuisine_name: string;
  ingredients?: RecipeIngredient[];
}

export interface RecipePayload {
  title: string;
  description: string | null;
  prep_time: number;
  cook_time: number;
  servings: number;
  difficulty: string;
  cuisine_id: number;
  ingredients: { ingredient_id: number; quantity: number; unit: string }[];
}

export interface ReportStats {
  total_recipes: number;
  avg_prep_time: number;
  avg_cook_time: number;
  avg_servings: number;
  cuisine_breakdown: { cuisine_name: string; count: number }[];
}

export interface ReportResponse {
  recipes: Recipe[];
  stats: ReportStats;
}

export async function fetchRecipes(): Promise<Recipe[]> {
  const res = await api.get<Recipe[]>("/recipes");
  return res.data;
}

export async function fetchRecipe(id: number): Promise<Recipe> {
  const res = await api.get<Recipe>(`/recipes/${id}`);
  return res.data;
}

export async function createRecipe(data: RecipePayload): Promise<{ id: number }> {
  const res = await api.post<{ id: number }>("/recipes", data);
  return res.data;
}

export async function updateRecipe(id: number, data: RecipePayload): Promise<{ id: number }> {
  const res = await api.put<{ id: number }>(`/recipes/${id}`, data);
  return res.data;
}

export async function deleteRecipe(id: number): Promise<void> {
  await api.delete(`/recipes/${id}`);
}

export async function fetchReport(params: Record<string, string | number>): Promise<ReportResponse> {
  const res = await api.get<ReportResponse>("/recipes/report", { params });
  return res.data;
}
