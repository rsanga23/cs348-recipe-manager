from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from psycopg.rows import dict_row

from ..database import get_db

router = APIRouter(prefix="/recipes", tags=["recipes"])


class IngredientEntry(BaseModel):
    ingredient_id: int
    quantity: float
    unit: str


class RecipeCreate(BaseModel):
    title: str
    description: str | None = None
    prep_time: int
    cook_time: int
    servings: int
    difficulty: str
    cuisine_id: int
    ingredients: list[IngredientEntry] = []


class RecipeUpdate(BaseModel):
    title: str
    description: str | None = None
    prep_time: int
    cook_time: int
    servings: int
    difficulty: str
    cuisine_id: int
    ingredients: list[IngredientEntry] = []


@router.get("")
def list_recipes(conn=Depends(get_db)):
    with conn.cursor(row_factory=dict_row) as cur:
        cur.execute("""
            SELECT r.id, r.title, r.description, r.prep_time, r.cook_time,
                   r.servings, r.difficulty, r.date_added, r.cuisine_id,
                   c.name AS cuisine_name
            FROM recipes r
            JOIN cuisines c ON r.cuisine_id = c.id
            ORDER BY r.date_added DESC, r.id DESC
        """)
        return cur.fetchall()


@router.get("/{recipe_id}")
def get_recipe(recipe_id: int, conn=Depends(get_db)):
    with conn.cursor(row_factory=dict_row) as cur:
        cur.execute("""
            SELECT r.id, r.title, r.description, r.prep_time, r.cook_time,
                   r.servings, r.difficulty, r.date_added, r.cuisine_id,
                   c.name AS cuisine_name
            FROM recipes r
            JOIN cuisines c ON r.cuisine_id = c.id
            WHERE r.id = %s
        """, [recipe_id])
        recipe = cur.fetchone()
        if recipe is None:
            raise HTTPException(status_code=404, detail="Recipe not found")

        cur.execute("""
            SELECT ri.id, ri.ingredient_id, i.name AS ingredient_name,
                   ri.quantity, ri.unit
            FROM recipe_ingredients ri
            JOIN ingredients i ON ri.ingredient_id = i.id
            WHERE ri.recipe_id = %s
            ORDER BY i.name
        """, [recipe_id])
        recipe["ingredients"] = cur.fetchall()
        return recipe


@router.post("", status_code=201)
def create_recipe(body: RecipeCreate, conn=Depends(get_db)):
    with conn.transaction():
        with conn.cursor(row_factory=dict_row) as cur:
            cur.execute("""
                INSERT INTO recipes (title, description, prep_time, cook_time,
                                     servings, difficulty, cuisine_id)
                VALUES (%s, %s, %s, %s, %s, %s, %s)
                RETURNING id
            """, [body.title, body.description, body.prep_time, body.cook_time,
                  body.servings, body.difficulty, body.cuisine_id])
            recipe_id = cur.fetchone()["id"]

            for ing in body.ingredients:
                cur.execute("""
                    INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit)
                    VALUES (%s, %s, %s, %s)
                """, [recipe_id, ing.ingredient_id, ing.quantity, ing.unit])

            return {"id": recipe_id}


@router.put("/{recipe_id}")
def update_recipe(recipe_id: int, body: RecipeUpdate, conn=Depends(get_db)):
    with conn.transaction():
        with conn.cursor(row_factory=dict_row) as cur:
            cur.execute("""
                UPDATE recipes
                SET title = %s, description = %s, prep_time = %s, cook_time = %s,
                    servings = %s, difficulty = %s, cuisine_id = %s
                WHERE id = %s
                RETURNING id
            """, [body.title, body.description, body.prep_time, body.cook_time,
                  body.servings, body.difficulty, body.cuisine_id, recipe_id])
            if cur.fetchone() is None:
                raise HTTPException(status_code=404, detail="Recipe not found")

            cur.execute("DELETE FROM recipe_ingredients WHERE recipe_id = %s", [recipe_id])
            for ing in body.ingredients:
                cur.execute("""
                    INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit)
                    VALUES (%s, %s, %s, %s)
                """, [recipe_id, ing.ingredient_id, ing.quantity, ing.unit])

            return {"id": recipe_id}


@router.delete("/{recipe_id}", status_code=204)
def delete_recipe(recipe_id: int, conn=Depends(get_db)):
    with conn.cursor() as cur:
        cur.execute("DELETE FROM recipes WHERE id = %s RETURNING id", [recipe_id])
        if cur.fetchone() is None:
            raise HTTPException(status_code=404, detail="Recipe not found")
    conn.commit()
