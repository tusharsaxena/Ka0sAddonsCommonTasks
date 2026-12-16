#!/usr/bin/env python3
"""Mark owed smoke checks passed, on the owner's word (round 9, 2026-12-16).

Scope: checks added or changed since the addon's last tagged release (2.0.0-release).
A blank result is filled only when its check block holds at least one line that
git blame attributes to a commit after the tag. Blanks on checks untouched since the
release are left as they are.

Usage: mark-smoke.py <repo-dir> [--tag 2.0.0-release] [--write]
Prints one line per filled result; writes only with --write.
"""
import re
import subprocess
import sys

MARK = "pass (owner-marked 2026-12-16)"
BLANK_RESULT = re.compile(r"^(.*\bResult:)\s*$")
TABLE_ROW = re.compile(r"^\|.*\|\s*$")


def changed_lines(repo, path, tag):
    """Set of 1-based line numbers last changed after tag."""
    out = subprocess.run(
        ["git", "-C", repo, "blame", "--porcelain", f"{tag}..HEAD", "--", path],
        capture_output=True, text=True, check=True).stdout
    changed, boundary = set(), {}
    cur = None
    for line in out.splitlines():
        m = re.match(r"^([0-9a-f]{40}) \d+ (\d+)", line)
        if m:
            cur = (m.group(1), int(m.group(2)))
            boundary.setdefault(m.group(1), False)
            continue
        if line == "boundary" and cur:
            boundary[cur[0]] = True
        if line.startswith("\t") and cur:
            changed.add(cur)
    return {n for sha, n in changed if not boundary.get(sha)}


def cells(row):
    return [c.strip() for c in row.strip().strip("|").split("|")]


def process(repo, path, tag, write):
    full = f"{repo}/{path}"
    try:
        lines = open(full, encoding="utf-8", newline="").read().split("\n")
    except FileNotFoundError:
        return 0
    try:
        changed = changed_lines(repo, path, tag)
    except subprocess.CalledProcessError:
        return 0
    filled = 0
    header = None  # current table header cells
    for i, raw in enumerate(lines):
        line = raw.rstrip("\r")
        eol = "\r" if raw.endswith("\r") else ""
        n = i + 1
        if TABLE_ROW.match(line):
            cs = cells(line)
            if header is None:
                header = cs
                continue
            if set("".join(cs)) <= set("-: "):
                continue
            last = header[-1].lower() if header else ""
            if last.startswith("result") and len(cs) == len(header) and cs[-1] == "" and n in changed:
                # sign-off tables: date column first, "(not run yet)"
                if cs[0] == "(not run yet)":
                    cs[0] = "2026-12-16"
                    cs[-1] = "pass (owner-marked)"
                else:
                    cs[-1] = MARK
                lines[i] = "| " + " | ".join(cs) + " |" + eol
                filled += 1
                print(f"{path}:{n}: table {cs[0][:40]}")
            continue
        header = None
        m = BLANK_RESULT.match(line)
        if not m:
            continue
        # walk back to the start of this check's block
        j = i
        while j > 0:
            prev = lines[j - 1].rstrip("\r")
            if prev.strip() == "" or prev.startswith("#") or BLANK_RESULT.match(prev) or "Result:" in prev:
                break
            j -= 1
            if prev.startswith("- ") or re.match(r"^\*\*[A-Z][A-Za-z0-9]*(-[A-Za-z0-9]+)*[ .]", prev):
                break
        block = range(j + 1, n + 1)
        if any(k in changed for k in block):
            lines[i] = m.group(1) + " " + MARK + eol
            filled += 1
            head = lines[j].rstrip("\r")[:70]
            print(f"{path}:{n}: {head}")
    if write and filled:
        open(full, "w", encoding="utf-8", newline="").write("\n".join(lines))
    return filled


def main():
    args = sys.argv[1:]
    write = "--write" in args
    tag = "2.0.0-release"
    if "--tag" in args:
        tag = args[args.index("--tag") + 1]
    repo = args[0]
    total = 0
    for path in ("docs/smoke-tests.md",):
        total += process(repo, path, tag, write)
    print(f"TOTAL {repo} {total}")


if __name__ == "__main__":
    main()
