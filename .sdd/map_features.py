"""Static route and test inventory. Pairs are review candidates only."""
import ast
from collections import defaultdict
from pathlib import Path
import re


VERBS = {"get", "post", "put", "patch", "delete", "head", "options"}


def test_key(name):
    return "test " + " ".join(re.findall(r"[^\W_]+", name.casefold()))


def python_features(text):
    for node in ast.walk(ast.parse(text)):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            if node.name.startswith("test_"):
                yield test_key(node.name[5:]), node.lineno
            for dec in node.decorator_list:
                if not isinstance(dec, ast.Call) or not isinstance(dec.func, ast.Attribute):
                    continue
                verb = dec.func.attr.lower()
                if verb not in VERBS | {"route"}:
                    continue
                try:
                    path = ast.literal_eval(dec.args[0])
                    methods = [verb] if verb != "route" else ["get"]
                    for kw in dec.keywords:
                        if kw.arg is None:
                            raise ValueError("dynamic options")
                        if kw.arg == "methods":
                            methods = ast.literal_eval(kw.value)
                    if (not isinstance(path, str) or not path.startswith("/") or
                            not isinstance(methods, (list, tuple)) or not methods or
                            not all(isinstance(m, str) and m.lower() in VERBS for m in methods)):
                        raise ValueError
                except (IndexError, ValueError, TypeError):
                    yield None, dec.lineno
                    continue
                for method in methods:
                    yield method.upper() + " " + path, dec.lineno


# Consume strings and comments before looking for literal JS calls.
TOKEN = re.compile(r"""//[^\n]*|/\*.*?\*/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|"""
                   r"\x60(?:\\.|[^\x60\\])*\x60|\b(?:(?:app|router|server)\s*\.\s*"
                   r"(?P<verb>get|post|put|patch|delete|head|options)|(?P<test>it|test))\s*\(",
                   re.S)
ARG = re.compile(r"""\s*(['"])([^'"\\\n]+)\1\s*[,)]""")


def js_features(text):
    line, pos = 1, 0
    for match in TOKEN.finditer(text):
        line += text.count("\n", pos, match.start())
        pos = match.start()
        if not match.lastgroup:
            continue
        arg = ARG.match(text, match.end())
        key = None
        if arg:
            if match["test"]:
                key = test_key(arg[2])
            elif arg[2].startswith("/"):
                key = match["verb"].upper() + " " + arg[2]
        yield key, line


def run(root, args, result, inventory):
    target = Path(args.target).resolve()
    if not target.is_dir() or root.is_relative_to(target) or target.is_relative_to(root):
        return result({}, "Choose separate project roots", ["Invalid target"])
    features = defaultdict(lambda: {"legacy": [], "target": []})
    unknown = []
    for side, base in (("legacy", root), ("target", target)):
        for name in inventory(base):
            path = base / name
            if path.suffix not in {".py", ".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs"}:
                continue
            scanner = python_features if path.suffix == ".py" else js_features
            try:
                for key, line in scanner(path.read_text(encoding="utf-8-sig")):
                    if key:
                        features[key][side].append(f"{name}:{line}")
                    else:
                        unknown.append(f"{side}/{name}:{line}")
            except (SyntaxError, UnicodeError, RecursionError):
                unknown.append(f"{side}/{name}")
    for row in features.values():
        left, right = len(row["legacy"]), len(row["target"])
        row["status"] = ("AMBIGUOUS" if max(left, right) > 1 else "ADDED" if not left
                         else "MISSING" if not right else "MATCHED")
    uncertain = unknown or not features or any(r["status"] != "MATCHED" for r in features.values())
    return result({"features": features, "UNVERIFIED": unknown},
                  "Confirm candidates against actual behavior and consumers",
                  warnings=["Coverage requires manual review"] if uncertain else [])
