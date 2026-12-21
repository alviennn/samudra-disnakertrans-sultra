"""Offline SQLite migration adapter. Accept only quiescent standalone snapshots."""
from contextlib import closing
from itertools import zip_longest
import json
import os
from pathlib import Path
import sqlite3
import tempfile
from typing import Protocol


class Adapter(Protocol):
    def inspect(self, source): ...
    def plan(self, tables, mapping): ...
    def apply(self, source, plan, candidate): ...
    def verify(self, source, plan, candidate): ...


def quoted(name):
    if not isinstance(name, str) or not name.strip() or "\0" in name:
        raise ValueError("invalid identifier")
    return '"' + name.replace('"', '""') + '"'


def offline(path):
    if not path.is_file() or any(os.path.lexists(str(path) + suffix)
                                 for suffix in ("-wal", "-journal", "-shm")):
        raise ValueError("snapshot required")
    db = sqlite3.connect(path.as_uri() + "?mode=ro&immutable=1", uri=True)
    db.execute("PRAGMA trusted_schema=OFF")
    return db


def table_rows(db, table):
    info = db.execute("SELECT wr FROM pragma_table_list WHERE schema='main' AND name=?", (table,)).fetchone()
    if not info:
        raise ValueError("unknown table")
    prefix = ""
    if not info[0]:
        names = {row[1].casefold() for row in db.execute("PRAGMA table_xinfo(" + quoted(table) + ")")}
        alias = next((name for name in ("rowid", "_rowid_", "oid") if name not in names), None)
        if not alias:
            raise ValueError("cannot verify rowid")
        prefix = alias + ", "
    return db.execute(f"SELECT {prefix}* FROM {quoted(table)} NOT INDEXED")


class SQLite:
    def inspect(self, source):
        rows = source.execute("SELECT name,sql FROM sqlite_schema WHERE type='table' ORDER BY name")
        tables = {}
        for name, sql in rows:
            if name.startswith("sqlite_"):
                continue
            if not sql.upper().startswith("CREATE TABLE"):
                raise ValueError("unsupported table")
            tables[name] = [r[1] for r in source.execute("PRAGMA table_xinfo(" + quoted(name) + ")")]
        if not tables:
            raise ValueError("no tables")
        return tables

    def plan(self, tables, mapping):
        if not isinstance(mapping, dict) or set(mapping) - {"tables", "columns"}:
            raise ValueError("unsupported mapping")
        moves, columns = mapping.get("tables", {}), mapping.get("columns", {})
        for section in (moves, columns):
            if not isinstance(section, dict) or set(section) - tables.keys():
                raise ValueError("unknown table")
        for name, cols in columns.items():
            if not isinstance(cols, dict) or set(cols) - set(tables[name]):
                raise ValueError("unknown column")
        return {name: (moves.get(name, name), columns.get(name, {})) for name in tables}

    def apply(self, source, plan, candidate):
        source.backup(candidate)
        candidate.execute("PRAGMA trusted_schema=OFF")
        candidate.execute("PRAGMA temp_store=MEMORY")
        candidate.execute("PRAGMA foreign_keys=ON")
        with candidate:
            candidate.execute("BEGIN")
            for old, (new, columns) in plan.items():
                if old != new:
                    candidate.execute(f"ALTER TABLE {quoted(old)} RENAME TO {quoted(new)}")
                for col, dest in columns.items():
                    candidate.execute(f"ALTER TABLE {quoted(new)} RENAME COLUMN {quoted(col)} TO {quoted(dest)}")

    def verify(self, source, plan, candidate):
        if (candidate.execute("PRAGMA integrity_check").fetchall() != [("ok",)]
                or candidate.execute("PRAGMA foreign_key_check").fetchone()):
            raise ValueError("integrity failure")
        counts = {}
        for old, (new, _) in plan.items():
            left = table_rows(source, old)
            right = table_rows(candidate, new)
            counts[new] = 0
            for a, b in zip_longest(left, right):
                if a != b or any(type(x) is not type(y) for x, y in zip(a, b)):
                    raise ValueError("content mismatch")
                counts[new] += 1
        return counts


def matches(existing, candidate, plan):
    with closing(offline(existing)) as db:
        schema = "SELECT type,name,sql FROM sqlite_schema ORDER BY type,name"
        if db.execute(schema).fetchall() != candidate.execute(schema).fetchall():
            return False
        SQLite().verify(candidate, {new: (new, {}) for new, _ in plan.values()}, db)
        return True


def run(root, args, result, inventory):
    if args.engine != "sqlite":
        return result({}, "Select a supported adapter", ["Only SQLite is supported"])
    if not args.source or not args.target:
        raise ValueError("missing path")
    source = (root / args.source).resolve()
    dest = Path(args.target).absolute()
    if (not source.is_relative_to(root) or dest.resolve() == source or dest.is_symlink()
            or not dest.parent.is_dir()):
        return result({}, "Choose a separate output file", ["Invalid migration paths"])
    adapter = SQLite()
    mapping = {}
    if args.mapping:
        path = (root / args.mapping).resolve()
        if not path.is_relative_to(root):
            raise ValueError("mapping outside project")
        mapping = json.loads(path.read_text(encoding="utf-8-sig"))
    phase = "inspect"
    try:
        with closing(offline(source)) as src, closing(sqlite3.connect(":memory:")) as candidate:
            tables = adapter.inspect(src)
            phase = "plan"
            plan = adapter.plan(tables, mapping)
            phase = "simulate"
            adapter.apply(src, plan, candidate)
            phase = "verify"
            counts = adapter.verify(src, plan, candidate)
            evidence = dict(mode="dry-run", mapping=plan, rows=counts)
            phase = "check destination"
            if dest.exists():
                if not matches(dest, candidate, plan):
                    raise ValueError("target conflict")
                evidence["mode"] = "already-migrated"
            elif args.apply:
                phase = "publish"
                with tempfile.TemporaryDirectory(dir=dest.parent) as folder:
                    staged = Path(folder) / "verified.db"
                    with closing(sqlite3.connect(staged)) as disk:
                        candidate.backup(disk)
                    if not matches(staged, candidate, plan):
                        raise ValueError("verification failure")
                    os.link(staged, dest)  # Atomic and fails if another process created the destination.
                evidence["mode"] = "applied"
            return result(evidence, "Review plan before --apply" if evidence["mode"] == "dry-run"
                          else "Run consumer checks before switching")
    except (sqlite3.Error, ValueError, OSError, OverflowError):
        return result({"phase": phase}, "Check offline snapshots, mapping, constraints and destination",
                      ["Migration blocked during " + phase])
