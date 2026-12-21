"""Deterministically route a task to direct, assisted, or guarded SDD lanes (0 LLM tokens)."""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path, PureWindowsPath


HIGH_RISK_TERMS = (
    "migrasi",
    "perubahan techstack",
    "ganti techstack",
    "switch tech stack",
    "legacy rebuild",
    "migration",
    "migrate",
    "schema",
    "database",
    "postgres",
    "rls",
    "auth",
    "oauth",
    "rbac",
    "permission",
    "payment",
    "payments",
    "refund",
    "billing",
    "checkout",
    "security",
    "encrypt",
    "secret",
    "deploy",
    "production",
    "release",
    "architecture",
    "redesign",
    "multi-module",
    "greenfield",
    "new project",
    "proyek baru",
    "fitur besar",
    "breaking change",
    "model spec",
    "ml pipeline",
    "golden eval",
)

HIGH_RISK_PATH_PARTS = (
    "migration",
    "migrations",
    "schema",
    "auth",
    "security",
    "billing",
    "payment",
    ".github/workflows",
    "infra",
    "terraform",
    "dockerfile",
)

DIRECT_OVERRIDE_TERMS = (
    "langsung coding",
    "skip spec",
    "perbaiki langsung",
)

DIRECT_HINT_TERMS = (
    "typo",
    "rename",
    "comment",
    "format",
    "lint",
    "small fix",
    "quick fix",
    "tweak",
    "hotfix",
    "bugfix",
    "bug fix",
    "perbaiki",
    "fix ",
    "explain",
    "question",
)

ASSISTED_HINT_TERMS = (
    "feature",
    "fitur",
    "refactor",
    "endpoint",
    "component",
    "komponen",
    "screen",
    "layar",
    "form",
    "filter",
    "export",
    "api",
    "ui",
    "page",
    "halaman",
    "add ",
    "tambah",
    "integrate",
    "integrasi",
)

LANE_METADATA = {
    "direct": {
        "vault_mode": "none",
        "gates": [],
        "next_step": "Execute directly without creating docs/vault/ files; run a focused regression check.",
    },
    "assisted": {
        "vault_mode": "scoped (docs/vault/changes/<feature>/{spec,tasks}.md)",
        "gates": ["brief-alignment", "final-verification"],
        "next_step": "Clarify ambiguities concisely, track in docs/vault/changes/<feature>/ if needed, build with ponytail/tdd, and verify.",
    },
    "guarded": {
        "vault_mode": "full (docs/vault/ + scoped change if brownfield)",
        "gates": ["Gate 1 (Intent & PRD)", "Gate 2 (Units & Design)", "Gate 3 (Release)"],
        "next_step": "Run full 5-stage SDD pipeline (Ground -> Intent & PRD -> Units & Design -> Bolts -> Release) with validate-vault.py --close.",
    },
}


def git_changed_files(project: Path) -> list[str]:
    result = subprocess.run(
        ["git", "diff", "--name-only", "-z", "HEAD"],
        cwd=project,
        capture_output=True,
        text=True, encoding="utf-8",
    )
    if result.returncode != 0:
        result = subprocess.run(
            ["git", "diff", "--name-only", "-z"],
            cwd=project,
            capture_output=True,
            text=True, encoding="utf-8",
        )
    if result.returncode != 0:
        return []
    return [path for path in result.stdout.split("\0") if path]


def strip_non_goals(text: str) -> str:
    kept: list[str] = []
    skip_section = False
    for line in text.splitlines():
        stripped = line.strip()
        if re.match(r"^#{1,6}\s+", stripped):
            skip_section = bool(re.search(r"\b(non-goals|out of scope)\b", stripped, re.I))
            if not skip_section:
                kept.append(line)
            continue
        if skip_section:
            continue
        if re.match(r"^[-*]\s+\*\*(?:explicit\s+)?(non-goals|out of scope)\s*:?\*\*", stripped, re.I):
            continue
        kept.append(line)
    return "\n".join(kept)


def inspect_prd(prd_path: Path) -> tuple[str, int]:
    text = prd_path.read_text(encoding="utf-8-sig")
    active_text = strip_non_goals(text)
    req_ids = set(re.findall(r"\bREQ-\d+\b", active_text))
    ac_ids = set(re.findall(r"\bAC-\d+\b", active_text))
    return active_text, max(len(req_ids), len(ac_ids))


def match_terms(text: str, terms: tuple[str, ...]) -> list[str]:
    lowered = text.lower()
    hits = []
    for term in terms:
        pattern = re.escape(term.strip())
        if term.endswith(" "):
            if re.search(rf"\b{pattern}\b", lowered):
                hits.append(term.strip())
        elif " " in term or "-" in term:
            if term in lowered:
                hits.append(term)
        else:
            if re.search(rf"\b{pattern}\b", lowered):
                hits.append(term)
    return hits


def route_task(
    task: str = "",
    files: list[str] | None = None,
    file_count: int | None = None,
    risk: str | None = None,
    prd_text: str = "",
    req_count: int = 0,
    skip_spec: bool = False,
) -> dict:
    normalized_files = dict.fromkeys(
        PureWindowsPath(path.strip()).as_posix() for path in (files or []) if path.strip()
    )
    effective_count = file_count if file_count is not None else len(normalized_files)
    combined_text = f"{task}\n{prd_text}".strip()
    reasons: list[str] = []

    high_terms = match_terms(combined_text, HIGH_RISK_TERMS)
    high_paths = [
        f for f in normalized_files
        if any(part in f.lower() for part in HIGH_RISK_PATH_PARTS)
    ]
    override_hits = match_terms(task, DIRECT_OVERRIDE_TERMS)
    direct_hits = match_terms(task, DIRECT_HINT_TERMS)
    assisted_hits = match_terms(combined_text, ASSISTED_HINT_TERMS)

    if skip_spec or override_hits:
        reasons.append("explicit fast-path / skip-spec requested")
        if high_terms or high_paths or risk == "high":
            reasons.append("note: high-risk signals present; keep safety & regression checks active")
        lane = "direct"
    elif risk == "high":
        reasons.append("explicit risk=high")
        lane = "guarded"
    elif high_terms:
        reasons.append(f"high-risk domain terms: {', '.join(high_terms[:4])}")
        lane = "guarded"
    elif high_paths:
        reasons.append(f"high-risk paths: {', '.join(high_paths[:3])}")
        lane = "guarded"
    elif effective_count >= 6:
        reasons.append(f"broad blast radius ({effective_count} files >= 6)")
        lane = "guarded"
    elif req_count >= 4:
        reasons.append(f"multi-requirement scope ({req_count} REQ/AC items >= 4)")
        lane = "guarded"
    elif risk == "medium" or 3 <= effective_count <= 5 or req_count in {2, 3}:
        if risk == "medium":
            reasons.append("explicit risk=medium")
        if 3 <= effective_count <= 5:
            reasons.append(f"moderate file scope ({effective_count} files)")
        if req_count in {2, 3}:
            reasons.append(f"scoped requirement set ({req_count} REQ/AC items)")
        lane = "assisted"
    elif assisted_hits and not (direct_hits and effective_count <= 2 and req_count == 0):
        reasons.append(f"feature/refactor keywords: {', '.join(assisted_hits[:3])}")
        lane = "assisted"
    elif effective_count <= 2 and (direct_hits or risk == "low" or effective_count in {1, 2}):
        if direct_hits:
            reasons.append(f"small-change keywords: {', '.join(direct_hits[:3])}")
        if effective_count:
            reasons.append(f"tight file scope ({effective_count} file(s))")
        if risk == "low":
            reasons.append("explicit risk=low")
        lane = "direct"
    else:
        reasons.append("defaulting to assisted for balanced scope & verification")
        lane = "assisted"

    meta = LANE_METADATA[lane]
    return {
        "lane": lane,
        "file_count": effective_count,
        "req_count": req_count,
        "reasons": reasons,
        "vault_mode": meta["vault_mode"],
        "gates": meta["gates"],
        "next_step": meta["next_step"] + (
            " For visible UI, follow the sdd-lifecycle UI quality gate before design"
            " and verify the rendered result before completion, even with --skip-spec."
        ),
    }


def _execute(args: argparse.Namespace) -> int:
    files = list(args.file_list)
    if args.files_csv:
        files.extend(part.strip() for part in args.files_csv.split(",") if part.strip())
    if args.git_diff:
        files.extend(git_changed_files(args.project))

    prd_text, req_count = ("", 0)
    if args.prd is not None:
        try:
            prd_text, req_count = inspect_prd(args.prd)
        except (OSError, UnicodeError) as exc:
            print(f"PRD read error: {exc}", file=sys.stderr)
            return 2

    decision = route_task(
        task=args.task,
        files=files,
        file_count=args.file_count,
        risk=args.risk,
        prd_text=prd_text,
        req_count=req_count,
        skip_spec=args.skip_spec,
    )
    if args.json:
        print(json.dumps(decision, indent=2))
    else:
        print(f"Lane: {decision['lane']}")
        print(f"Vault: {decision['vault_mode']}")
        print(f"Reasons: {'; '.join(decision['reasons'])}")
        print(f"Next: {decision['next_step']}")
    return 0


def parse_and_run(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--task", default="", help="short task description or user request")
    parser.add_argument("--file", action="append", default=[], dest="file_list", help="target file path (repeatable)")
    parser.add_argument("--files", default="", dest="files_csv", help="comma-separated target file paths")
    parser.add_argument("--file-count", type=int, default=None, help="override touched file count")
    parser.add_argument("--project", type=Path, default=Path("."), help="project directory for --git-diff")
    parser.add_argument("--git-diff", action="store_true", help="include changed files from git diff")
    parser.add_argument("--prd", type=Path, default=None, help="optional PRD/spec markdown file to inspect")
    parser.add_argument("--risk", choices=["low", "medium", "high"], default=None, help="explicit risk level")
    parser.add_argument("--skip-spec", action="store_true", help="explicit fast-path escape hatch")
    parser.add_argument("--json", action="store_true", help="emit JSON output")
    return _execute(parser.parse_args(argv))


if __name__ == "__main__":
    sys.exit(parse_and_run())
