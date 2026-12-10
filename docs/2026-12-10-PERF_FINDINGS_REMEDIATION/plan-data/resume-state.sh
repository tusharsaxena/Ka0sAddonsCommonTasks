#!/usr/bin/env bash
# Progress for 2026-12-10-PERF_FINDINGS_REMEDIATION, computed from git alone.
# An item is done when a commit whose subject starts "<ID>: " (or "... + <ID>: ") exists on the run branch
# (or master after the merge) of the repo that owns it, or when exceptions.tsv lists it.
set -u
HERE=$(cd "$(dirname "$0")" && pwd); GIT=$(cd "$HERE/../../../.." && pwd); BR=feat/2026-12-10-perf-findings
done=0; total=0
while IFS=$'\t' read -r id ms repo title deps rest; do
  [ "$id" = id ] && continue; total=$((total+1)); r="$GIT/$repo"
  ref=$BR; git -C "$r" rev-parse -q --verify "$ref" >/dev/null || ref=master
  if git -C "$r" log "$ref" --since=2026-12-10T00:00:00 --format=%s 2>/dev/null | grep -qE "(^|\+ )$id: |^$id \+ " \
     || grep -q "^$id"$'\t' "$HERE/exceptions.tsv"; then done=$((done+1)); st=DONE; else st=todo; fi
  printf '%-5s %-4s %-22s %-10s %s\n' "$st" "$ms" "$repo" "$id" "$title"
done < "$HERE/items.tsv"
echo "---- $done / $total done"
