import sqlite3
import os
from contextlib import closing

path = os.getenv("DATABASE_URL", "database.db")

def get_connection():
    connection = sqlite3.connect(path)
    connection.row_factory = sqlite3.Row
    return connection

def close_connection(connection):
    connection.close()

def init_db():
    with closing(get_connection()) as connection: #as connection, connection
        connection = get_connection()
        cursor = connection.cursor()
        cursor.execute("""CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL
        )""")
        
        cursor.execute("""CREATE TABLE IF NOT EXISTS files (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        owner_id INTEGER,
        FOREIGN KEY (owner_id) REFERENCES users(id)
        )""")

        connection.commit()