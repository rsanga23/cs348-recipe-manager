import os
from contextlib import contextmanager
from psycopg_pool import ConnectionPool

DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "5432")
DB_NAME = os.getenv("DB_NAME", "cs348")
DB_USER = os.getenv("DB_USER", "cs348")
DB_PASS = os.getenv("DB_PASS", "cs348")

conninfo = f"host={DB_HOST} port={DB_PORT} dbname={DB_NAME} user={DB_USER} password={DB_PASS}"

pool: ConnectionPool | None = None


def open_pool():
    global pool
    pool = ConnectionPool(conninfo=conninfo, min_size=2, max_size=10)
    pool.wait()


def close_pool():
    global pool
    if pool:
        pool.close()
        pool = None


def get_db():
    """FastAPI dependency that yields a psycopg connection from the pool."""
    if pool is None:
        raise RuntimeError("Connection pool is not initialised")
    with pool.connection() as conn:
        yield conn
