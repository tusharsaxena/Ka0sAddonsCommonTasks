#!/usr/bin/env bash
# Progress for 2026-12-13-ISSUE_BATCH, computed from git alone.
# An item is done when a commit whose subject starts "<ID>: " (or carries "+ <ID>: " / "<ID> + ")
# exists on the run branch (or master after the merge) of the repo that owns it, or exceptions.tsv lists it.
set -u
HERE=$(cd "$(dirname "$0")" && pwd); GIT=$(cd "$HERE/../../../.." && pwd); BR=feat/2026-12-13-issue-batch
done=0; total=0; filter=${1:-}
while IFS=$'\t' read -r id ms repo title deps rest; do
  [ "$id" = id ] && continue; total=$((total+1)); r="$GIT/$repo"
  ref=$BR; git -C "$r" rev-parse -q --verify "$ref" >/dev/null || ref=master
  if git -C "$r" log "$ref" --since=2026-12-13T00:00:00 --format=%s 2>/dev/null | grep -qE "(^|\+ )$id( \+ [A-Z0-9-]+)*: |^$id \+ " \
     || grep -q "^$id"$'\t' "$HERE/exceptions.tsv"; then done=$((done+1)); st=DONE; else st=todo; fi
  [ -n "$filter" ] && [ "$filter" != "$ms" ] && [ "$filter" != "$repo" ] && continue
  printf '%-5s %-3s %-30s %-8s %s\n' "$st" "$ms" "$repo" "$id" "${title:0:70}"
done < "$HERE/items.tsv"
echo "---- $done / $total done"
