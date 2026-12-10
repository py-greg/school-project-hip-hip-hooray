import sqlite3
import os

path = os.getenv("DATABASE_URL", "database.db")

def get_connection():
    connection = sqlite3.connect(path)
    return connection

def close_connection(connection):
    connection.close()

def init_db():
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
    connection.close()