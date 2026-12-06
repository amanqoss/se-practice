import sqlite3
import unittest

from study import format_task
from tasks import add_task, finish_task, initialize, list_tasks


class QueueTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        initialize(self.db)

    def test_empty_queue(self):
        self.assertEqual(list_tasks(self.db), [])

    def test_add_trims_title_and_keeps_id_order(self):
        first = add_task(self.db, "  Sorting  ", 1)
        second = add_task(self.db, "Graphs", 480)
        self.assertEqual(list_tasks(self.db), [(first, "Sorting", 1, 0), (second, "Graphs", 480, 0)])

    def test_invalid_minutes_do_not_write(self):
        for minutes in (0, 481, 1.5, True):
            with self.subTest(minutes=minutes), self.assertRaises(ValueError):
                add_task(self.db, "Sorting", minutes)
        self.assertEqual(list_tasks(self.db), [])

    def test_invalid_title_does_not_write(self):
        for title in ("  ", "x" * 101):
            with self.subTest(title=title), self.assertRaises(ValueError):
                add_task(self.db, title, 25)
        self.assertEqual(list_tasks(self.db), [])

    def test_complete_once_and_keep_history(self):
        task = add_task(self.db, "Index practice", 20)
        self.assertTrue(finish_task(self.db, task))
        self.assertFalse(finish_task(self.db, task))
        self.assertEqual(list_tasks(self.db), [])
        self.assertEqual(list_tasks(self.db, True), [(task, "Index practice", 20, 1)])

    def test_missing_id_changes_nothing(self):
        self.assertFalse(finish_task(self.db, 99))
        self.assertEqual(list_tasks(self.db, True), [])

    def test_R1_multiline_add_preserves_existing_rows(self):
        seed = add_task(self.db, "Read", 20)
        with self.assertRaisesRegex(ValueError, "single line"):
            add_task(self.db, "Study\nAlgebra", 30)
        self.assertEqual(list_tasks(self.db, True), [(seed, "Read", 20, 0)])


class FormattingTests(unittest.TestCase):
    def test_open_and_finished_rows(self):
        self.assertEqual(format_task((3, "Joins", 25, 0)), "#3 [open] Joins (25 min)")
        self.assertEqual(format_task((3, "Joins", 25, 1)), "#3 [done] Joins (25 min)")

    def test_R1_legacy_multiline_task_uses_one_display_line(self):
        self.assertEqual(format_task((7, "Read\r\nChapter", 30, 0)), "#7 [open] Read Chapter (30 min)")


class CommandTests(unittest.TestCase):
    def test_R2_out_of_range_id_is_a_user_error(self):
        from contextlib import redirect_stderr
        from io import StringIO
        from study import main

        for value in ("0", "-2", str(2**63)):
            with self.subTest(value=value), redirect_stderr(StringIO()) as err:
                self.assertEqual(main(["--db", ":memory:", "done", value]), 1)
                self.assertIn("Task ID must be", err.getvalue())
