from fastapi import APIRouter, Depends
from psycopg.rows import dict_row

from ..database import get_db

router = APIRouter(prefix="/ingredients", tags=["ingredients"])


@router.get("")
def list_ingredients(conn=Depends(get_db)):
    with conn.cursor(row_factory=dict_row) as cur:
        cur.execute("SELECT id, name, category FROM ingredients ORDER BY category, name")
        return cur.fetchall()
