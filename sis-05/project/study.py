"""Command-line interface for Study Queue."""
import argparse
import sqlite3
import sys
from contextlib import closing

from tasks import add_task, finish_task, initialize, list_tasks


def format_task(row):
    task_id, title, minutes, finished = row
    title = " ".join(title.splitlines())  
    state = "done" if finished else "open"
    return f"#{task_id} [{state}] {title} ({minutes} min)"


def main(argv=None):
    parser = argparse.ArgumentParser(description="Keep a local queue of study tasks.")
    parser.add_argument("--db", default="study.sqlite3", help="SQLite file (default: study.sqlite3)")
    commands = parser.add_subparsers(dest="command", required=True)
    add = commands.add_parser("add", help="Add a task with an estimated duration")
    add.add_argument("title", help="Single-line task title, 1–100 characters")
    add.add_argument("minutes", type=int)
    done = commands.add_parser("done", help="Complete an open task by ID")
    done.add_argument("id", type=int, help="Positive task ID shown by list")
    listing = commands.add_parser("list", help="List open tasks in order of entry")
    listing.add_argument("--all", action="store_true", help="Include completed tasks")
    args = parser.parse_args(argv)
    try:
        with closing(sqlite3.connect(args.db)) as db:
            initialize(db)
            if args.command == "add":
                task_id = add_task(db, args.title, args.minutes)
                print(f"Added task #{task_id}.")
            elif args.command == "done":
                if not finish_task(db, args.id):
                    raise ValueError("No open task with that ID.")
                print(f"Completed task #{args.id}.")
            else:
                rows = list_tasks(db, args.all)
                if not rows:
                    print("No tasks to show.")
                for row in rows:
                    print(format_task(row))
    except (ValueError, sqlite3.Error) as exc:
        print(exc, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
