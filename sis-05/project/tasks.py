"""Storage and operations for a local study queue."""
import sqlite3


def initialize(db):
    db.execute("""
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY,
            title TEXT NOT NULL,
            minutes INTEGER NOT NULL CHECK (minutes BETWEEN 1 AND 480),
            finished INTEGER NOT NULL DEFAULT 0 CHECK (finished IN (0, 1))
        )
    """)


def add_task(db, title, minutes):
    title = title.strip()
    if len(title.splitlines()) > 1:
        raise ValueError("Keep the task title on a single line.")
    if not 1 <= len(title) <= 100:
        raise ValueError("Use a title between 1 and 100 characters.")
    if type(minutes) is not int or not 1 <= minutes <= 480:
        raise ValueError("Choose a whole number from 1 to 480 minutes.")
    with db:
        cursor = db.execute("INSERT INTO tasks (title, minutes) VALUES (?, ?)", (title, minutes))
    return cursor.lastrowid


def finish_task(db, task_id):
    if type(task_id) is not int or not 1 <= task_id <= 2**63 - 1:
        raise ValueError("Task ID must be a positive SQLite integer.")
    with db:
        cursor = db.execute("UPDATE tasks SET finished = 1 WHERE id = ? AND finished = 0", (task_id,))
    return cursor.rowcount == 1


def list_tasks(db, include_done=False):
    query = "SELECT id, title, minutes, finished FROM tasks"
    if not include_done:
        query += " WHERE finished = 0"
    return db.execute(query + " ORDER BY id").fetchall()
