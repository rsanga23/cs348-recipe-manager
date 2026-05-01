import api from "./client";

export interface Cuisine {
  id: number;
  name: string;
}

export interface Ingredient {
  id: number;
  name: string;
  category: string;
}

export async function fetchCuisines(): Promise<Cuisine[]> {
  const res = await api.get<Cuisine[]>("/cuisines");
  return res.data;
}

export async function fetchIngredients(): Promise<Ingredient[]> {
  const res = await api.get<Ingredient[]>("/ingredients");
  return res.data;
}
