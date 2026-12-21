"""Offline SDD workflow. Never import code from the inspected project."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
from runpy import run_path
import shutil
import sys
import tempfile

HERE = Path(__file__).resolve().parent
ROUTE = run_path(str(HERE / "route_lane.py"))["route_task"]
VAULT = run_path(str(HERE / "validate-vault.py"))
SKIP = {".git", ".sdd", ".venv", "venv", "node_modules", "__pycache__", ".next",
        "dist", "build", "vendor", "coverage", "target", ".gradle", ".idea", ".agents"}
MANIFEST = {"package.json", "composer.json", "pyproject.toml", "go.mod", "Cargo.toml",
            "pubspec.yaml", "requirements.txt", "pom.xml", "build.gradle", "build.gradle.kts"}
SOURCE = {".py", ".ts", ".tsx", ".js", ".jsx", ".vue", ".svelte", ".php", ".java", ".rs",
          ".go", ".cs", ".swift", ".kt", ".dart", ".html", ".rb", ".cpp", ".c", ".ipynb"}


def local(root, name):
    if not isinstance(name, str) or not name or Path(name).is_absolute() or Path(name).drive:
        raise ValueError("expected project-relative path")
    path = root / name
    if ".." in Path(name).parts or not path.resolve().is_relative_to(root):
        raise ValueError("path escapes project")
    return path


def digest(path):
    with path.open("rb") as stream:
        h = hashlib.sha256()
        for chunk in iter(lambda: stream.read(65536), b""):
            h.update(chunk)
        return h.hexdigest()


def inventory(root):
    def fail(error):
        raise error

    for base, dirs, names in os.walk(root, onerror=fail):
        folder = Path(base)
        dirs[:] = sorted(d for d in dirs if d not in SKIP and not d.startswith(".")
                         and not (folder / d).is_symlink() and (folder / d).resolve().is_relative_to(root))
        for name in sorted(names):
            path = folder / name
            if not name.startswith(".") and not path.is_symlink() and path.is_file():
                yield path.relative_to(root).as_posix()


def result(evidence, next_step, issues=None, warnings=None):
    return dict(status="BLOCKED" if issues else "WARNING" if warnings else "READY",
                evidence=evidence, issues=(issues or []) + (warnings or []), next_step=next_step)


def inspect(root, a):
    files = [p for p in inventory(root) if not p.startswith(("docs/vault/", "skills/sdd-lifecycle/"))]
    manifests = [p for p in files if Path(p).name in MANIFEST]
    sources = [p for p in files if Path(p).suffix in SOURCE]
    issues, warnings = [], []
    migration = r"\b(legacy rebuild|rewrite|bangun ulang|migrasi platform|(?:migrasi|migrate)\b[^\n]{0,80}\b(?:ke|to)|(?:perubahan|ganti|ubah|switch|change|migrasi|revamp)\s+(?:tech\s*)?stack)\b"
    if re.search(migration, a.task, re.I):
        kind = "migration"
        if not sources:
            issues.append("Identify legacy source and contracts")
    elif any(p.startswith(("apps/", "packages/")) for p in manifests) or "pnpm-workspace.yaml" in files:
        kind = "hybrid"
    elif sources:
        kind = "existing"
    elif manifests:
        kind = "starterkit"
    elif all(Path(p).suffix.lower() in {".md", ".txt", ".mdc"} for p in files):
        kind = "greenfield"
    else:
        kind = "unknown"
        issues.append("Clarify workspace type")
    decision = ROUTE(task=a.task, files=a.file, risk=a.risk)
    lane = decision["lane"]
    if kind in {"migration", "greenfield"} or a.risk == "high" or any(
            "high-risk" in reason for reason in decision["reasons"]):
        lane = "guarded"
    patterns = [p for p in sources if set(Path(p).parts) & {
        "components", "routes", "api", "models", "services", "layouts", "tests", "auth"}]
    callers = {}
    candidates = patterns[:15]
    for source in sources[:250] if candidates else []:
        with (root / source).open("rb") as stream:
            lines = stream.read(65536).decode("utf8", errors="ignore").splitlines()
        imports = "\n".join(line for line in lines if re.search(r"\b(import|require|from|include)\b", line))
        for target in candidates:
            stem = Path(target).stem
            if source != target and re.search(r"(?<!\w)" + re.escape(stem) + r"(?!\w)", imports):
                callers.setdefault(target, []).append(source)
    checks = {}
    for labels, required in ((a.require, True), (a.optional, False)):
        for label in labels:
            checks[label] = bool(shutil.which(label))
            if not checks[label]:
                (issues if required else warnings).append("Missing tool: " + label)
    for key in a.env:
        if not re.fullmatch("[A-Za-z_][A-Za-z0-9_]*", key):
            raise ValueError("provide environment names only")
        if not os.environ.get(key):
            issues.append("Missing environment name: " + key)
    for name in a.skill:
        if not re.fullmatch(r"[\w-]+", name):
            raise ValueError("invalid skill directory name")
        if not (HERE.parents[1] / name / "SKILL.md").is_file():
            issues.append("Missing sibling skill: " + name)
    stage = "Intent" if kind == "greenfield" else "Ground"
    ev = dict(kind=kind, stage=stage, lane=lane, reasons=decision["reasons"], manifests=manifests,
              sources=sources[:10], patterns=patterns[:15], tools=checks,
              callers=callers, reuse="Prefer reuse where current imports match. Verify caller contracts first."
              if callers else "UNVERIFIED")
    return result(ev, "Resolve issues and repeat inspect" if issues else
                  stage + ": verify scope, contracts and prerequisites for " + lane, issues, warnings)


def definitions(path):
    import ast
    if path.suffix != ".py":
        return None
    try:
        tree = ast.parse(path.read_bytes())
    except (SyntaxError, ValueError, RecursionError):
        return None
    return {node.name: node.lineno for node in tree.body
            if isinstance(node, (ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef))}


def bind(root, a):
    hashes, issues, symbols = {}, [], {}
    for name in a.new:
        if os.path.lexists(local(root, name)):
            issues.append("Already exists: " + name)
    for name in a.file:
        path = local(root, name)
        if not path.is_file():
            issues.append("Missing: " + name)
        else:
            hashes[name] = digest(path)
    for item in a.expect + a.symbol:
        name, claim = item.rsplit(":", 1)
        path = local(root, name)
        if not path.is_file():
            issues.append("Missing: " + name)
            continue
        hashes[name] = digest(path)
        if item in a.expect and hashes[name] != claim:
            issues.append("Contract changed: " + name)
        if item in a.symbol:
            index = definitions(path)
            if index is None or claim not in index:
                issues.append("UNVERIFIED symbol: " + item)
            else:
                symbols[item] = index[claim]
    if not (hashes or a.new or issues):
        raise ValueError("empty claims")
    return result(dict(files=hashes, symbols=symbols, planned=a.new),
                  "Reconcile claims and rebind" if issues else "Run the scoped Bolt", issues)


def preview(root, a):
    if a.surface in {"cli", "tweak"}:
        return result({}, "Check affected area and action" if a.surface == "tweak" else "Test CLI output")
    if a.surface not in {"web", "native"}:
        raise ValueError("choose a surface")
    targets = {"direction": a.file[0] if a.file else None, "mobile": a.mobile, "recovery": a.recovery}
    if a.surface == "web":
        targets["desktop"] = a.desktop
    missing = []
    for role, name in targets.items():
        if not name or not local(root, name).is_file() or not local(root, name).stat().st_size:
            missing.append("UNVERIFIED: " + role)
    return result(targets, "Supply missing previews" if missing else
                  "Inspect artifacts manually and request Gate 2 approval", missing)


def git(root, *args):
    import subprocess
    try:
        p = subprocess.run(["git", "-c", "core.fsmonitor=false", *args], cwd=root,
                           capture_output=True, timeout=30)
    except (FileNotFoundError, subprocess.TimeoutExpired):
        return None
    return p.stdout.decode("utf8").rstrip("\n") if p.returncode == 0 else None


def vault_dir(root, a):
    folder = "docs/vault"
    if a.change:
        if not re.fullmatch(r"[\w-]+", a.change):
            raise ValueError("invalid change")
        folder += "/changes/" + a.change
    return local(root, folder)


def sync(root, a):
    if git(root, "rev-parse", "--show-prefix") != "":
        return result({}, "Run at repository root", ["Git baseline unavailable"])
    base = a.base or "HEAD"
    revision = git(root, "rev-parse", "--verify", "--end-of-options", base + "^{commit}")
    if not revision:
        return result({}, "Confirm the baseline", ["Unknown Git revision"])
    paths = set()
    for command in (["diff", "--no-ext-diff", "--no-renames", "--name-only", "-z", revision, "--"],
                    ["diff", "--cached", "--no-renames", "--name-only", "-z", "HEAD", "--"],
                    ["ls-files", "--others", "--exclude-standard", "-z"]):
        output = git(root, *command)
        if output is None:
            return result({}, "Check Git state", ["Incomplete diff"])
        paths.update(p for p in output.split("\0") if p and not VAULT["is_vault_meta"](p))
    folder = vault_dir(root, a)
    units = folder / ("tasks.md" if a.change else "UNITS.md")
    text = VAULT["read_plan"](local(root, str(units.relative_to(root))))
    mapping = VAULT["parse_unit_file_map"](text)
    affected = set()
    unknown = []
    for name in sorted(paths):
        hits = {uid for uid, pats in mapping.items() if any(VAULT["matches_pattern"](name, p) for p in pats)}
        affected.update(hits)
        if not hits:
            unknown.append(name)
    return result(dict(base=revision, changed_files=sorted(paths), affected_units=sorted(affected),
                       unplanned_files=unknown), "Map unknown files and rebind impacted Units" if paths else
                  "Check baseline evidence", warnings=["Unmapped changes"] if unknown else [])


def atomic(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as tmp:
        try:
            tmp.write(json.dumps(data, indent=2).encode("utf8"))
            tmp.close()
            os.replace(tmp.name, path)
        finally:
            tmp.close()
            Path(tmp.name).unlink(missing_ok=True)


def read_object(path):
    data = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise ValueError("object required")
    return data


def snapshot(root, files):
    if not isinstance(files, (dict, list)) or not files:
        raise ValueError("expected file set")
    return {f: digest(local(root, f)) if local(root, f).is_file() else None for f in files}


def unit_files(root, folder, change, unit):
    plan = folder / ("tasks.md" if change else "UNITS.md")
    text = VAULT["read_plan"](local(root, plan.relative_to(root).as_posix()), unit)
    patterns = VAULT["parse_unit_file_map"](text).get(VAULT["unit_id"](unit), [])
    return sorted(name for name in inventory(root) if not VAULT["is_vault_meta"](name)
                  and any(VAULT["matches_pattern"](name, pat) for pat in patterns))


def plan_stamp(folder, change, unit):
    body = VAULT["read_plan"](folder / ("tasks.md" if change else "UNITS.md"), unit)
    return hashlib.sha256(body.encode("utf8")).hexdigest()


def checkpoint(root, a):
    folder = vault_dir(root, a)
    path = folder / "checkpoint.json"
    if path.is_symlink():
        raise ValueError("invalid checkpoint")
    head = git(root, "rev-parse", "--verify", "HEAD")
    if a.action == "checkpoint":
        if not all((a.unit, a.bolt, a.next, a.revision, a.proof, a.file)):
            raise ValueError("missing checkpoint metadata")
        names = ("spec.md", "tasks.md") if a.change else ("INTENT.md", "UNITS.md")
        scope = unit_files(root, folder, a.change, a.unit)
        hashes = snapshot(root, a.file + scope + [(folder / n).relative_to(root).as_posix() for n in names])
        if None in hashes.values():
            return result({}, "Check files and retry", ["Missing source or vault"])
        data = dict(version=1, head=head, files=hashes, scope=scope, unit=a.unit, bolt=a.bolt, revision=a.revision,
                    plan=plan_stamp(folder, a.change, a.unit),
                    proof=a.proof, blockers=a.blocker, next_step=a.next)
        atomic(path, data)
        return result(data, "Resume after checking the workspace")
    data = read_object(path)
    if data["version"] != 1 or not isinstance(data["files"], dict) or not all(
            isinstance(data[k], str) and data[k] for k in ("unit", "bolt", "revision", "proof", "next_step")):
        raise ValueError("unknown checkpoint")
    issues = list(data["blockers"])
    if (a.revision and a.revision != data["revision"]) or data["head"] != head:
        issues.append("Revision changed")
    if (snapshot(root, data["files"]) != data["files"]
            or plan_stamp(folder, a.change, data["unit"]) != data["plan"]
            or unit_files(root, folder, a.change, data["unit"]) != data["scope"]):
        issues.append("Scoped files changed")
    return result(data, "Recheck scope and repeat verification" if issues else data["next_step"], issues)


def delivery(root, a):
    folder = vault_dir(root, a)
    intent = local(root, (folder / ("spec.md" if a.change else "INTENT.md")).relative_to(root).as_posix())
    ids = re.findall(r"^\s*[-*]\s+(?:\[[ xX]\]\s+)?(AC-\d+)\b",
                     intent.read_text(encoding="utf-8-sig"), re.M)
    if not a.revision or not ids or len(set(ids)) != len(ids):
        raise ValueError("missing revision or invalid intent")
    report = read_object(local(root, a.report))
    issues, evidence = [], {}
    if set(report["results"]) - set(ids):
        issues.append("Unknown criteria in report")
    stale = report["revision"] != a.revision or report["intent"] != digest(intent)
    for key in ids:
        row = report["results"].get(key, {})
        if not isinstance(row, dict):
            raise ValueError("invalid evidence")
        files = row.get("files")
        proof = row.get("proof")
        status = row.get("status", "UNVERIFIED")
        if status != "PASS":
            status = "FAIL" if status == "FAIL" else "UNVERIFIED"
        elif (not isinstance(proof, str) or not VAULT["meaningful_evidence"](proof.strip())
              or not isinstance(files, dict) or not files or not all(files.values())):
            status = "UNVERIFIED"
        elif stale or snapshot(root, files) != files:
            status = "STALE"
        evidence[key] = dict(status=status, proof=proof)
        if status != "PASS":
            issues.append(key + ": " + status)
    return result(evidence, "Repeat missing or stale checks" if issues else "Review evidence before closure", issues)


def index(root, a):
    if not a.file:
        raise ValueError("provide source files")
    evidence, issues = {}, []
    for name in a.file:
        path = local(root, name)
        symbols = definitions(path) if path.is_file() else None
        evidence[name] = symbols
        if symbols is None:
            issues.append("UNVERIFIED: " + name)
    return result(evidence, "Verify unsupported sources manually" if issues else "Bind required definitions", issues)


def memory(root, a):
    path = local(root, "docs/vault/preferences.json")
    if path.is_symlink() or path.parent.resolve() != path.parent:
        raise ValueError("invalid preferences path")
    data = read_object(path) if path.exists() else {"local": {}, "approved": {}, "history": {}}
    if a.action == "recall":
        return result(data["local"], "Confirm relevance before applying preferences")
    key = a.key
    if not key or not re.fullmatch(r"[\w.-]+", key):
        raise ValueError("invalid key")
    local_values, approved = data["local"], data["approved"]
    history = data["history"].setdefault(key, [])
    if a.action == "undo":
        if not history:
            return result({}, "Review preference history", ["No previous value"])
        previous = history.pop()
        for table, value in zip((local_values, approved), previous):
            if value is None:
                table.pop(key, None)
            else:
                table[key] = value
    else:
        history.append([local_values.get(key), approved.get(key)])
        if a.action == "remember":
            if not a.value or not a.value.strip():
                raise ValueError("empty preference")
            local_values[key] = a.value
        elif not a.approve or key not in local_values:
            return result({}, "Obtain explicit approval for the specific value", ["Promotion blocked"])
        else:
            approved[key] = local_values[key]
    atomic(path, data)
    return result(data, "Review approved values before sharing outside this project")


def parity(root, a):
    if not a.target or not a.file:
        raise ValueError("provide replacement and output fixtures")
    target = Path(a.target).resolve()
    if target.is_relative_to(root) or root.is_relative_to(target) or not target.is_dir():
        return result({}, "Choose separate existing roots", ["Invalid or overlapping roots"])
    baseline = snapshot(root, a.file)
    candidate = snapshot(target, a.file)
    evidence = {p: "PASS" if h and candidate[p] == h else "MISMATCH" for p, h in baseline.items()}
    issues = [p for p, status in evidence.items() if status != "PASS"]
    return result(evidence, "Keep legacy active, restore the candidate fixture and rerun" if issues
                  else "Review behavior and rollback before cutover", issues)


def unit(root, a):
    if not a.unit:
        raise ValueError("specify --unit")
    folder = vault_dir(root, a)
    path = folder / ("tasks.md" if a.change else "UNITS.md")
    body = VAULT["read_plan"](local(root, path.relative_to(root).as_posix()), a.unit)
    return result(dict(body=body), "Check only the cited dependencies and active Bolt")


ACTIONS = {"inspect": inspect, "bind": bind, "preview": preview, "sync": sync, "checkpoint": checkpoint, "resume": checkpoint, "delivery": delivery, "index": index, "remember": memory, "recall": memory, "promote": memory, "undo": memory, "parity": parity, "unit": unit}
ACTIONS["compare-runs"] = lambda root, args: run_path(str(HERE / "compare_runs.py"))["run"](
    root, args, result, inventory)
ACTIONS["migrate-data"] = lambda root, args: run_path(str(HERE / "migrate_data.py"))["run"](
    root, args, result, inventory)
ACTIONS["map-features"] = lambda root, args: run_path(str(HERE / "map_features.py"))["run"](
    root, args, result, inventory)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=ACTIONS)
    parser.add_argument("project", type=Path)
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--task", default="")
    parser.add_argument("--risk", choices=["low", "medium", "high"])
    for flag in ("file", "require", "optional", "env", "skill"):
        parser.add_argument("--" + flag, action="append", default=[])
    for key in ("new", "expect", "symbol"):
        parser.add_argument("--" + key, action="append", default=[])
    for key in ("surface", "desktop", "mobile", "recovery"):
        parser.add_argument("--" + key)
    for key in ("change", "unit", "bolt", "revision", "proof", "next", "base"):
        parser.add_argument("--" + key)
    parser.add_argument("--blocker", action="append", default=[])
    parser.add_argument("--report")
    for key in ("key", "value", "target"):
        parser.add_argument("--" + key)
    parser.add_argument("--approve", action="store_true")
    # Unit selection uses the shared --unit flag.
    parser.add_argument("--engine", default="sqlite")
    parser.add_argument("--source")
    parser.add_argument("--mapping")
    parser.add_argument("--apply", action="store_true")
    parser.add_argument("--legacy-cmd")
    parser.add_argument("--candidate-cmd")
    parser.add_argument("--cases")
    parser.add_argument("--timeout", type=float, default=30)
    a = parser.parse_args()
    try:
        root = a.project.resolve(strict=True)
        if not root.is_dir():
            raise ValueError("invalid project")
        data = ACTIONS[a.action](root, a)
        code = int(data["status"] == "BLOCKED")
    except (ValueError, KeyError, TypeError, OSError, RuntimeError) as exc:
        data = result({}, "Correct input and retry", ["Invalid or inaccessible input: " + type(exc).__name__])
        code = 2
    if a.action == "unit" and not a.json and not code:
        if hasattr(sys.stdout, "reconfigure"):
            sys.stdout.reconfigure(encoding="utf-8")
        print(data["evidence"]["body"])
    else:
        print(json.dumps(dict(version=1, action=a.action, **data), indent=None if a.json else 2))
    return code


if __name__ == "__main__":
    sys.exit(main())
