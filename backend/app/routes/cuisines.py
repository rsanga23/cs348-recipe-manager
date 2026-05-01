from fastapi import APIRouter, Depends
from psycopg.rows import dict_row

from ..database import get_db

router = APIRouter(prefix="/cuisines", tags=["cuisines"])


@router.get("")
def list_cuisines(conn=Depends(get_db)):
    with conn.cursor(row_factory=dict_row) as cur:
        cur.execute("SELECT id, name FROM cuisines ORDER BY name")
        return cur.fetchall()
