from fastapi import APIRouter, Depends, Query
from psycopg.rows import dict_row

from ..database import get_db

router = APIRouter(prefix="/recipes/report", tags=["report"])


@router.get("")
def recipe_report(
    cuisine_id: int | None = Query(None),
    difficulty: str | None = Query(None),
    min_prep: int | None = Query(None),
    max_prep: int | None = Query(None),
    min_cook: int | None = Query(None),
    max_cook: int | None = Query(None),
    ingredient_id: int | None = Query(None),
    conn=Depends(get_db),
):
    conditions: list[str] = []
    params: list[object] = []

    if cuisine_id is not None:
        conditions.append("r.cuisine_id = %s")
        params.append(cuisine_id)
    if difficulty is not None:
        conditions.append("r.difficulty = %s")
        params.append(difficulty)
    if min_prep is not None:
        conditions.append("r.prep_time >= %s")
        params.append(min_prep)
    if max_prep is not None:
        conditions.append("r.prep_time <= %s")
        params.append(max_prep)
    if min_cook is not None:
        conditions.append("r.cook_time >= %s")
        params.append(min_cook)
    if max_cook is not None:
        conditions.append("r.cook_time <= %s")
        params.append(max_cook)
    if ingredient_id is not None:
        conditions.append("""
            EXISTS (
                SELECT 1 FROM recipe_ingredients ri
                WHERE ri.recipe_id = r.id AND ri.ingredient_id = %s
            )
        """)
        params.append(ingredient_id)

    where_clause = ""
    if conditions:
        where_clause = "WHERE " + " AND ".join(conditions)

    with conn.cursor(row_factory=dict_row) as cur:
        cur.execute(f"""
            SELECT r.id, r.title, r.description, r.prep_time, r.cook_time,
                   r.servings, r.difficulty, r.date_added, r.cuisine_id,
                   c.name AS cuisine_name
            FROM recipes r
            JOIN cuisines c ON r.cuisine_id = c.id
            {where_clause}
            ORDER BY r.date_added DESC, r.id DESC
        """, params)
        recipes = cur.fetchall()

        cur.execute(f"""
            SELECT COUNT(*) AS total_recipes,
                   COALESCE(ROUND(AVG(r.prep_time), 1), 0) AS avg_prep_time,
                   COALESCE(ROUND(AVG(r.cook_time), 1), 0) AS avg_cook_time,
                   COALESCE(ROUND(AVG(r.servings), 1), 0) AS avg_servings
            FROM recipes r
            JOIN cuisines c ON r.cuisine_id = c.id
            {where_clause}
        """, params)
        stats = cur.fetchone()

        cur.execute(f"""
            SELECT c.name AS cuisine_name, COUNT(*) AS count
            FROM recipes r
            JOIN cuisines c ON r.cuisine_id = c.id
            {where_clause}
            GROUP BY c.name
            ORDER BY count DESC
        """, params)
        cuisine_breakdown = cur.fetchall()

    return {
        "recipes": recipes,
        "stats": {**stats, "cuisine_breakdown": cuisine_breakdown},
    }
