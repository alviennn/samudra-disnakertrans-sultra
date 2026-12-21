"""Compare explicitly approved, trusted, single-process local test runners."""
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import time


def command(value):
    argv = json.loads(value)
    if (not isinstance(argv, list) or not argv or not all(isinstance(x, str) for x in argv)
            or not Path(argv[0]).is_absolute() or not Path(argv[0]).is_file()
            or Path(argv[0]).suffix.lower() in {".bat", ".cmd"}):
        raise ValueError("Expected absolute executable and literal arguments")
    return argv


def execute(argv, cwd, payload, timeout):
    env = {k: os.environ[k] for k in ("PATH", "SystemRoot", "WINDIR", "TEMP", "TMP", "LANG")
           if k in os.environ}
    env["PYTHONIOENCODING"] = "utf-8"
    with tempfile.TemporaryFile() as output, tempfile.TemporaryFile() as stdin:
        stdin.write(payload)
        stdin.seek(0)
        try:
            with subprocess.Popen(argv, cwd=cwd, shell=False, env=env, stdin=stdin,
                                  stdout=output, stderr=subprocess.DEVNULL) as proc:
                start = time.monotonic()
                try:
                    status = "OK" if proc.wait(timeout=timeout) == 0 else "ERROR"
                except subprocess.TimeoutExpired:
                    status = "TIMEOUT"
                finally:
                    if proc.poll() is None:
                        proc.kill()
                        proc.wait()
                end = time.monotonic()
        except OSError:
            now = time.monotonic()
            return "ERROR", now, now, None
        output.seek(0)
        h = hashlib.sha256()
        for chunk in iter(lambda: output.read(65536), b""):
            h.update(chunk)
        if output.tell() == 0 and status == "OK":
            status = "EMPTY"
        return status, start, end, h.digest()


def verdict(a, b, overlap):
    for status in ("TIMEOUT", "ERROR", "EMPTY"):
        if status in (a[0], b[0]):
            return status
    if a[3] != b[3]:
        return "MISMATCH"
    return "PASS" if overlap > 0 else "NO_OVERLAP"


def run(root, args, result, inventory):
    if not args.approve:
        return result({}, "Review both commands and pass --approve", ["Approval required"])
    target = Path(args.target).resolve()
    if not target.is_dir() or root.is_relative_to(target) or target.is_relative_to(root):
        return result({}, "Choose two separate test directories", ["Invalid target"])
    left, right = command(args.legacy_cmd), command(args.candidate_cmd)
    path = (root / args.cases).resolve()
    if not path.is_relative_to(root) or not 0 < args.timeout <= 3600:
        raise ValueError("Invalid input")
    cases = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(cases, dict) or not cases or not all(re.fullmatch(r"[\w.-]{1,64}", k) for k in cases):
        raise ValueError("Supply case IDs")
    evidence, issues = {}, []
    with ThreadPoolExecutor(max_workers=2) as pool:
        for key, case in cases.items():
            payload = (json.dumps(case, allow_nan=False) + "\n").encode()
            futures = [pool.submit(execute, cmd, folder, payload, args.timeout)
                       for cmd, folder in ((left, root), (right, target))]
            a, b = [f.result() for f in futures]
            overlap = max(0, min(a[2], b[2]) - max(a[1], b[1]))
            status = verdict(a, b, overlap)
            if status != "PASS":
                issues.append(key + ": " + status)
            evidence[key] = dict(status=status, overlap_ms=round(overlap * 1000, 3),
                                 legacy_ms=round((a[2] - a[1]) * 1000, 3),
                                 candidate_ms=round((b[2] - b[1]) * 1000, 3),
                                 legacy=a[0], candidate=b[0])
    return result(evidence, "Review failed cases locally" if issues else "Review remaining coverage", issues)
