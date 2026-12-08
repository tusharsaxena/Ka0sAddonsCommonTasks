#!/usr/bin/env python3
"""check-evidence.py -- ISS-LK129 third repair: every LibKa0s line the census cites must read the export.

For every evidence cell of the zero table (zero-table.md) and every consumers cell of the every-export
table (consumers-table.md) that names a LibKa0s library file as `<File>.lua:<line>` (or a range
`<File>.lua:<a>-<b>`, or a bare `:<line>` continuing the previous file in the same cell), open that
line in the LibKa0s checkout at HEAD and confirm it mentions the export's name through a qualifying
receiver. The `kept_because` column of verdicts.tsv (rendered into doclines.tsv, not into either
table) is checked the same way and reported in its own section.

A file is a LibKa0s library file when LibKa0s/<File>.lua exists at HEAD (git ls-files). Paths with a
folder (modules/, core/, settings/, tests/) are host or suite files and are not checked here.

Qualifying receiver, after the line's `--` comment is stripped (a comment never qualifies):
  lib kind        `<r>.Name` / `<r>:Name` where <r> is `lib` or `self` in a file whose own `lib` is the
                  row's major, or any local the file binds to LibStub("LibKa0s-<Major>-1.0") (directly, or
                  through a no-argument getter that returns that lookup); or, in the major's own file,
                  a bare read of a local the file aliases to the export (`lib.NAME = NAME`, or
                  `local NAME = lib.NAME`), its assignment excluded
  instance kind   `<r>.Name` / `<r>:Name` for any receiver except a local bound to another major
  descriptor      `<r>.name` for any receiver except a local bound to another major, or a table-key
                  fill `name = ...` that starts the line or follows `{`, `,` or `;` (not a name in a
                  `local` or `for` list)
  instance, also  a by-name forwarder: the quoted name as a call argument (`read(spec, "Name", id)`),
                  printed as `[by name]` so it can be told from a receiver read
For a range, at least one line of it must qualify.

Usage: python3 check-evidence.py <LibKa0s checkout> <census dir>
Exit 0 when every citation qualifies, 1 otherwise. Pure standard library.
"""
import os
import re
import subprocess
import sys

LIBROOT, DIR = sys.argv[1], sys.argv[2]

files = subprocess.run(["git", "-C", LIBROOT, "ls-files", "LibKa0s/*.lua"], capture_output=True,
                       text=True, check=True).stdout.split()
LIBFILES = {os.path.basename(f) for f in files}
HEAD = subprocess.run(["git", "-C", LIBROOT, "rev-parse", "--short=8", "HEAD"], capture_output=True,
                      text=True, check=True).stdout.strip()

_cache = {}


def lines_of(fname):
    if fname not in _cache:
        blob = subprocess.run(["git", "-C", LIBROOT, "show", "HEAD:LibKa0s/" + fname],
                              capture_output=True, check=True).stdout.decode("utf-8", "replace")
        _cache[fname] = blob.replace("\r\n", "\n").split("\n")
    return _cache[fname]


_fileinfo = {}


def file_info(fname):
    """(own major short name or None, {local name: major short name})."""
    if fname in _fileinfo:
        return _fileinfo[fname]
    own, binds, getters, aliases = None, {}, {}, set()
    src = lines_of(fname)
    majorconst = None
    for ln in src:
        m = re.match(r'\s*local\s+MAJOR\s*(?:,\s*\w+)?\s*=\s*"LibKa0s-([A-Za-z]+)-1\.0"', ln)
        if m:
            majorconst = m.group(1)
        m = re.match(r'\s*local\s+lib\s*=\s*(?:LibStub\s+and\s+)?LibStub:NewLibrary\(\s*MAJOR', ln)
        if m and majorconst:
            own = majorconst
        for m in re.finditer(r'\b(?:local\s+)?([A-Za-z_]\w*)\s*=\s*(?:LibStub\s+and\s+)?LibStub\(\s*"LibKa0s-([A-Za-z]+)-1\.0"', ln):
            binds[m.group(1)] = m.group(2)
            if m.group(1) == "lib" and own is None:
                own = m.group(2)
        # a getter that returns the major, and the locals assigned from it
        m = re.match(r'\s*local\s+function\s+([A-Za-z_]\w*)\s*\(\s*\)\s*return\s+(?:LibStub\s+and\s+)?LibStub\(\s*"LibKa0s-([A-Za-z]+)-1\.0"', ln)
        if m:
            getters[m.group(1)] = m.group(2)
        for m in re.finditer(r'\b(?:local\s+)?([A-Za-z_]\w*)\s*=\s*([A-Za-z_]\w*)\(\s*\)', ln):
            if m.group(2) in getters:
                binds[m.group(1)] = getters[m.group(2)]
        # a local alias of an own export: `lib.NAME = NAME` or `local NAME = lib.NAME`
        m = re.match(r'\s*lib\.([A-Za-z_]\w*)\s*=\s*([A-Za-z_]\w*)\s*$', ln) or \
            re.match(r'\s*local\s+([A-Za-z_]\w*)\s*=\s*lib\.([A-Za-z_]\w*)\s*$', ln)
        if m and m.group(1) == m.group(2):
            aliases.add(m.group(1))
    _fileinfo[fname] = (own, binds, aliases)
    return own, binds, aliases


def strip_comment(ln):
    # drop a `--` comment that is not inside a string literal
    out, q, i = [], None, 0
    while i < len(ln):
        c = ln[i]
        if q:
            out.append(c)
            if c == "\\":
                out.append(ln[i + 1:i + 2])
                i += 2
                continue
            if c == q:
                q = None
        elif c in "\"'":
            q = c
            out.append(c)
        elif ln.startswith("--", i):
            break
        else:
            out.append(c)
        i += 1
    return "".join(out)


def qualifies(fname, lineno, major, kind, member):
    src = lines_of(fname)
    if lineno < 1 or lineno > len(src):
        return False, "(past end of file)"
    raw = src[lineno - 1]
    code = strip_comment(raw)
    own, binds, aliases = file_info(fname)
    others = {n for n, mj in binds.items() if mj != major}
    mine = {n for n, mj in binds.items() if mj == major}
    if own == major:
        mine |= {"lib", "self"}
    else:
        others.add("lib")
    name = re.escape(member)
    for m in re.finditer(r'([A-Za-z_][\w]*|\]|\))\s*[.:]\s*' + name + r'\b', code):
        r = m.group(1)
        if kind == "lib":
            if r in mine:
                return True, raw.strip()
        elif r not in others:
            return True, raw.strip()
    if kind == "lib" and own == major and member in aliases and \
            re.search(r'(?<![\w.:])' + name + r'\b(?!\s*=[^=])', code):
        return True, raw.strip()
    if kind == "descriptor":
        for m in re.finditer(r'(^|[{,;])\s*' + name + r'\s*=(?!=)', code):
            # not a name in a `local a, b = ...` or `for k, v in` list: no `=` since the keyword
            if not re.search(r'\b(local|for)\b[^=]*$', code[:m.start() + 1]):
                return True, raw.strip()
    if kind == "instance" and re.search(r'[(,]\s*"' + name + r'"\s*[,)]', code):
        return True, "[by name] " + raw.strip()
    return False, raw.strip()


CITE = re.compile(r'(?<![\w/.-])(?:LibKa0s/)?([A-Za-z0-9_]+\.lua):(\d+(?:-\d+)?(?:,\s*\d+(?:-\d+)?)*)'
                  r'|(?<=[\s`(/]):(\d+(?:-\d+)?)\b')


def citations(cell):
    """`File.lua:N`, `File.lua:A-B`, `File.lua:N, M` (a list after one file), and a bare `:N` that
    continues the previous file of the same cell."""
    out, last = [], None
    for m in CITE.finditer(cell):
        if m.group(1):
            last, spans = m.group(1), m.group(2)
        else:
            if not last:
                continue
            spans = m.group(3)
        if last not in LIBFILES:
            continue
        for sp in re.split(r',\s*', spans):
            a, _, b = sp.partition("-")
            out.append((last, int(a), int(b or a)))
    return out


def parse_export(cell):
    cell = cell.strip()
    m = re.match(r'`lib\.(.+)`$', cell)
    if m:
        return "lib", m.group(1)
    m = re.match(r'`(.+)` \((instance|descriptor)\)$', cell)
    return m.group(2), m.group(1)


def split_row(line):
    body = line.rstrip("\r\n").strip()[1:-1]
    cells = re.split(r'(?<!\\)\|', body)
    return [c.strip().replace("\\|", "|") for c in cells]


results = []  # (where, major, kind, member, file, a, b, ok, text)


def check(where, major, kind, member, cell):
    for fname, a, b in citations(cell):
        ok, text = False, ""
        for n in range(a, b + 1):
            ok, text = qualifies(fname, n, major, kind, member)
            if ok:
                break
        results.append((where, major, kind, member, fname, a, b, ok, text))


for table, col in (("zero-table.md", 2), ("consumers-table.md", 2)):
    with open(os.path.join(DIR, table), encoding="utf-8") as f:
        for line in f:
            if not line.startswith("| ") or line.startswith("| Major") or line.startswith("|---"):
                continue
            cells = split_row(line)
            kind, member = parse_export(cells[1])
            check(table, cells[0], kind, member, cells[col])

with open(os.path.join(DIR, "verdicts.tsv"), encoding="utf-8") as f:
    header = f.readline().rstrip("\r\n").split("\t")
    for line in f:
        row = dict(zip(header, line.rstrip("\r\n").split("\t")))
        check("verdicts.tsv:kept_because", row["major"], row["kind"], row["member"], row["kept_because"])

print("check-evidence.py: LibKa0s HEAD %s, census %s" % (HEAD, os.path.basename(os.path.abspath(DIR))))
fails = 0
for where in ("zero-table.md", "consumers-table.md", "verdicts.tsv:kept_because"):
    rs = [r for r in results if r[0] == where]
    bad = [r for r in rs if not r[7]]
    fails += len(bad)
    print("\n== %s: %d citations, %d pass, %d fail" % (where, len(rs), len(rs) - len(bad), len(bad)))
    for r in rs:
        span = "%d" % r[5] if r[5] == r[6] else "%d-%d" % (r[5], r[6])
        print("%s  %s|%s|%s  %s:%s  %s" % ("PASS" if r[7] else "FAIL", r[1], r[2], r[3], r[4], span,
                                           r[8][:140]))
print("\nTOTAL: %d citations, %d failures" % (len(results), fails))
sys.exit(1 if fails else 0)
