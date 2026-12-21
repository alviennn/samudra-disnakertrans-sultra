"""Check INTENT/spec acceptance IDs, UNITS/tasks Bolt coverage, closure gates, and git-diff drift."""
import argparse
import fnmatch
import json
import re
import subprocess
import sys
from pathlib import Path, PureWindowsPath


VAULT_META_FILES = {
    "AGENTS.md",
    "CLAUDE.md",
    "DESIGN.md",
    ".cursor/rules/sdd.mdc",
    ".github/copilot-instructions.md",
}
VAULT_META_PREFIXES = ("docs/vault/", ".sdd/")


def meaningful_evidence(value: str) -> bool:
    return bool(value and value.lower() not in {"-", "pending", "todo", "tbd"} and not value.startswith("<"))


def normalize_relpath(raw: str) -> str:
    cleaned = raw.strip().strip("`'\"()[]")
    if not cleaned:
        return ""
    path = PureWindowsPath(cleaned).as_posix()
    if cleaned.endswith(("/", "\\")) and not path.endswith("/"):
        return path + "/"
    return path


def looks_like_path_pattern(token: str) -> bool:
    if not token or "://" in token or token.startswith("<"):
        return False
    if "/" in token:
        return True
    if "*" in token and "." in token:
        return True
    return bool(re.fullmatch(r"[\w.-]+\.[A-Za-z0-9]{1,8}", token))


def extract_patterns(text: str) -> list[str]:
    found: list[str] = []
    # Prefer backticked tokens first, plus comma/semicolon-separated tokens.
    for match in re.findall(r"`([^`]+)`", text):
        for part in re.split(r"[,;]+", match):
            tok = normalize_relpath(part)
            if looks_like_path_pattern(tok):
                found.append(tok)
    stripped = re.sub(r"`[^`]+`", " ", text)
    for part in re.split(r"[\s,;]+", stripped):
        tok = normalize_relpath(part.rstrip(".:"))
        if looks_like_path_pattern(tok):
            found.append(tok)
    return list(dict.fromkeys(found))


def matches_pattern(file_path: str, pattern: str) -> bool:
    norm_file = normalize_relpath(file_path)
    norm_pat = normalize_relpath(pattern)
    if not norm_pat:
        return False
    if norm_pat.endswith("/"):
        return norm_file.startswith(norm_pat)
    if any(ch in norm_pat for ch in "*?["):
        return fnmatch.fnmatch(norm_file, norm_pat)
    return norm_file == norm_pat or norm_file.startswith(norm_pat + "/")


def is_vault_meta(file_path: str) -> bool:
    norm = normalize_relpath(file_path)
    return norm in VAULT_META_FILES or any(norm.startswith(prefix) for prefix in VAULT_META_PREFIXES)


def resolve_vault_files(project: Path, change: str | None = None) -> tuple[Path, Path]:
    vault = project / "docs" / "vault"
    if change:
        change_dir = vault / "changes" / change
        return change_dir / "spec.md", change_dir / "tasks.md"
    return vault / "INTENT.md", vault / "UNITS.md"


def unit_id(value):
    if not isinstance(value, str) or not re.fullmatch(r"(?:U-)?[A-Za-z0-9][\w.-]*", value):
        raise ValueError("Invalid Unit ID")
    value = value.removeprefix("U-")
    return str(int(value)) if value.isdecimal() else value


def read_plan(path, selected=None):
    """Read only the requested Unit, or assemble all Units for global checks."""
    text = path.read_text(encoding="utf-8-sig")
    target = unit_id(selected) if selected is not None else None
    heading = r"(?m)^##\s+Unit\s+([\w.-]+)(?::[^\n]*)?$"
    if "<!-- sdd:units-v1 -->" not in text:
        if target is None:
            return text
        headers = list(re.finditer(heading, text))
        for i, match in enumerate(headers):
            if unit_id(match[1]) == target:
                end = headers[i + 1].start() if i + 1 < len(headers) else len(text)
                return text[match.start():end]
        raise ValueError("Unit not found")

    directory = path.parent / "units"
    if directory.resolve() != path.parent.resolve() / "units":
        raise ValueError("Unit directory must be local")
    entries = {}
    for label, link in re.findall(r"\[(U-[\w.-]+)\]\(([^)]+)\)", text):
        key = unit_id(label)
        if link != f"units/{label}.md" or key in entries:
            raise ValueError("Invalid or duplicate Unit link: " + label)
        entries[key] = path.parent / link
    if not entries or (target is not None and target not in entries):
        raise ValueError("No matching Unit in index")
    if target is None and set(directory.glob("U-*.md")) != set(entries.values()):
        raise ValueError("Missing or unindexed Unit file")
    parts = []
    for key in ([target] if target else entries):
        file = entries[key]
        if file.is_symlink() or file.resolve().parent != directory.resolve():
            raise ValueError("Invalid Unit path")
        body = file.read_text(encoding="utf-8-sig")
        if re.findall(heading, body) != [key]:
            raise ValueError("Unit heading does not match " + file.name)
        parts.append(body)
    return "\n\n".join(parts)


def parse_unit_file_map(units_text: str) -> dict[str, list[str]]:
    unit_patterns: dict[str, list[str]] = {}
    current_unit: str | None = None
    columns: dict[str, int] = {}

    for line in units_text.splitlines():
        stripped = line.strip()
        if not stripped.startswith("|"):
            columns = {}
            if re.match(r"^#{1,2}\s", stripped):
                heading = re.fullmatch(r"##\s+Unit\s+([\w.-]+)(?:\s*:.*)?", stripped)
                current_unit = heading.group(1) if heading else None
                if current_unit is not None:
                    unit_patterns.setdefault(current_unit, [])
                continue
            if current_unit is not None and re.match(r"^[-*]\s+\*\*(Files|Scope(?:\s*&\s*Interfaces)?)\s*:?\*\*", stripped, re.I):
                after_label = re.sub(r"^[-*]\s+\*\*[^*]+\*\*\s*:?\s*", "", stripped)
                for pat in extract_patterns(after_label):
                    if pat not in unit_patterns[current_unit]:
                        unit_patterns[current_unit].append(pat)
            continue

        cells = [v.strip().strip("`") for v in re.split(r"(?<!\\)\|", stripped[1:].removesuffix("|"))]
        if "Bolt" in cells:
            columns = {name: i for i, name in enumerate(cells)}
            continue
        if not columns or all(re.fullmatch(r":?-+:?", v) for v in cells):
            continue
        if len(cells) != len(columns) or current_unit is None:
            continue
        if "Files" in columns:
            for pat in extract_patterns(cells[columns["Files"]]):
                if pat not in unit_patterns[current_unit]:
                    unit_patterns[current_unit].append(pat)
    return unit_patterns


def get_git_diff_files(project: Path, base: str | None = None) -> tuple[list[str], str | None]:
    changed: list[str] = []
    if base:
        cmds = [["git", "diff", "--name-only", "-z", base]]
    else:
        cmds = [
            ["git", "diff", "--name-only", "-z", "HEAD"],
            ["git", "diff", "--cached", "--name-only", "-z"],
        ]
    saw_success = False
    last_err = ""
    for cmd in cmds:
        res = subprocess.run(cmd, cwd=project, capture_output=True, text=True, encoding="utf-8")
        if res.returncode == 0:
            saw_success = True
            changed.extend(normalize_relpath(line) for line in res.stdout.split("\0") if line)
        else:
            last_err = res.stderr.strip() or res.stdout.strip()
    if not saw_success and not base:
        fallback = subprocess.run(["git", "diff", "--name-only", "-z"], cwd=project, capture_output=True, text=True, encoding="utf-8")
        if fallback.returncode == 0:
            saw_success = True
            changed.extend(normalize_relpath(line) for line in fallback.stdout.split("\0") if line)
        else:
            last_err = fallback.stderr.strip() or last_err
    if not saw_success:
        return [], f"git diff failed: {last_err or 'not a git repository'}"
    return sorted(set(changed)), None


def analyze_diff(project: Path, units_text: str, base: str | None = None) -> tuple[dict, list[str]]:
    changed_files, err = get_git_diff_files(project, base=base)
    if err:
        return {
            "changed_files": [],
            "affected_units": [],
            "mapped_files": {},
            "unplanned_files": [],
        }, [err]

    unit_patterns = parse_unit_file_map(units_text)
    mapped_files: dict[str, list[str]] = {}
    affected_units: set[str] = set()
    unplanned_files: list[str] = []

    for path in changed_files:
        if is_vault_meta(path):
            continue
        matched_units = [
            uid for uid, patterns in unit_patterns.items()
            if any(matches_pattern(path, pat) for pat in patterns)
        ]
        if matched_units:
            mapped_files[path] = matched_units
            affected_units.update(matched_units)
        else:
            unplanned_files.append(path)

    issues: list[str] = []
    if unplanned_files:
        issues.append(
            "DRIFT: unplanned file(s) outside declared Units: " + ", ".join(unplanned_files)
        )
    report = {
        "changed_files": changed_files,
        "affected_units": sorted(affected_units),
        "mapped_files": mapped_files,
        "unplanned_files": unplanned_files,
    }
    return report, issues


def validate(project: Path, close: bool = False, unit: str | None = None, change: str | None = None) -> list[str]:
    intent_path, units_path = resolve_vault_files(project, change=change)
    intent = intent_path.read_text(encoding="utf-8-sig")
    units = read_plan(units_path)
    ids = re.findall(r"^\s*[-*]\s+(?:\[[ xX]\]\s+)?(AC-\d+)\b", intent, re.M)
    issues = []
    if not ids or len(ids) != len(set(ids)):
        issues.append("INTENT: missing or duplicate AC definitions")
    covered = set()
    bolts = set()
    columns = {}
    current_unit = None
    scoped_bolts = 0
    for line_no, line in enumerate(units.splitlines(), 1):
        line = line.strip()
        if not line.startswith("|"):
            columns = {}
            if re.match(r"^#{1,2}\s", line):
                heading = re.fullmatch(r"##\s+Unit\s+([\w.-]+)(?:\s*:.*)?", line)
                current_unit = heading.group(1) if heading else None
            continue
        cells = [v.strip().strip("`") for v in re.split(r"(?<!\\)\|", line[1:].removesuffix("|"))]
        if "Bolt" in cells:
            columns = {name: i for i, name in enumerate(cells)}
            required = {"Bolt", "Criteria", "Status", "Verification Evidence"}
            if not required.issubset(columns) or len(columns) != len(cells):
                issues.append(f"UNITS:{line_no}: update Bolt table with Criteria, Status and Verification Evidence")
                columns = {}
            continue
        if not columns or all(re.fullmatch(r":?-+:?", v) for v in cells):
            continue
        if len(cells) != len(columns):
            issues.append(f"UNITS:{line_no}: invalid column count")
            continue
        bolt = cells[columns["Bolt"]]
        if not bolt or bolt in bolts:
            issues.append(f"UNITS:{line_no}: missing or duplicate Bolt ID")
        bolts.add(bolt)
        refs = [v for v in re.split(r"[,\s]+", cells[columns["Criteria"]]) if v]
        if not refs or set(refs) - set(ids):
            issues.append(f"{bolt}: missing or unknown AC reference")
        covered.update(refs)
        status = cells[columns["Status"]]
        evidence = cells[columns["Verification Evidence"]]
        if status not in {"todo", "in-progress", "done"}:
            issues.append(f"{bolt}: invalid status")
        if status == "done" and not meaningful_evidence(evidence):
            issues.append(f"{bolt}: done requires observed evidence")
        if close and (unit is None or unit == current_unit):
            scoped_bolts += 1
            if status != "done":
                issues.append(f"{bolt}: closure requires done status (found {status})")
            elif not evidence.startswith("PASS:") or not meaningful_evidence(evidence[5:].strip()):
                issues.append(f"{bolt}: closure requires PASS: followed by observed evidence")
    if close and unit is not None and not scoped_bolts:
        issues.append(f"Unit {unit}: no Bolts under a matching '## Unit {unit}: ...' heading")
    for ref in sorted(set(ids) - covered):
        issues.append(f"{ref}: no Bolt")
    return issues


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", type=Path)
    parser.add_argument("--close", action="store_true", help="require done status and recorded PASS evidence")
    parser.add_argument("--unit", help="limit closure checks to the Unit ID in a '## Unit ID: ...' heading")
    parser.add_argument("--change", help="validate a scoped change under docs/vault/changes/<name>/{spec,tasks}.md")
    parser.add_argument("--diff", action="store_true", help="detect unplanned git diff drift and list affected Units for incremental sync")
    parser.add_argument("--base", help="git base ref for --diff (defaults to HEAD + staged)")
    parser.add_argument("--json", action="store_true", help="emit JSON output")
    args = parser.parse_args()
    if args.unit is not None and not args.close:
        parser.error("--unit requires --close")
    if args.base is not None and not args.diff:
        parser.error("--base requires --diff")

    diff_report = None
    try:
        selected = args.unit
        if selected and selected.startswith("U-"):
            _, plan = resolve_vault_files(args.project, change=args.change)
            if "<!-- sdd:units-v1 -->" in plan.read_text(encoding="utf-8-sig"):
                selected = unit_id(selected)
        errors = validate(args.project, args.close, selected, args.change)
        if args.diff:
            _, units_path = resolve_vault_files(args.project, change=args.change)
            diff_report, diff_errors = analyze_diff(args.project, read_plan(units_path), base=args.base)
            errors.extend(diff_errors)
    except (OSError, ValueError) as exc:
        errors = [str(exc)]

    if args.json:
        payload = {"ok": not errors, "errors": errors}
        if diff_report is not None:
            payload["diff"] = diff_report
        print(json.dumps(payload, indent=2))
    else:
        for error in errors:
            print(error, file=sys.stderr)
        if diff_report is not None:
            units_str = ", ".join(diff_report["affected_units"]) if diff_report["affected_units"] else "none"
            print(f"Affected units to sync: {units_str}")
        if not errors:
            if args.close and args.diff:
                print("Vault closure and diff records OK")
            elif args.close:
                print("Vault closure records OK")
            elif args.diff:
                print("Vault diff OK")
            else:
                print("Vault structure OK")
    sys.exit(bool(errors))
