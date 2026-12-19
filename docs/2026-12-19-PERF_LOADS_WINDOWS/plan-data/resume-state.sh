#!/usr/bin/env bash
# Progress from git alone. Done = a commit whose subject starts "<ID>: " (or carries "<ID> + " / "+ <ID>:")
# on the run branch or, after merge, on the default branch; or a row in exceptions.tsv.
# The run builds in the live repos (the game loads them), siblings of this repo.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
PLAN_REPO="$(cd "$HERE/../../.." && pwd)"; GIT="${KA0S_GIT:-$(cd "$PLAN_REPO/.." && pwd)}"
BR=feat/2026-12-19-perf-loads-windows
SINCE=2026-12-19T00:00
defbr() { git -C "$1" symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##' || echo master; }
done=0; total=0
while IFS=$'\t' read -r id ms repo title deps rest; do
  [ "$id" = id ] && continue
  total=$((total+1)); d="$GIT/$repo"; state=TODO; pat="(^|\+ )$id(:| \+)"
  if cut -f1 "$HERE/exceptions.tsv" | grep -qx "$id"; then state=DONE-EXC
  elif [ "${id#PL-AUD-}" != "$id" ] && [ "$id" != PL-AUD-SUM ] && git -C "$PLAN_REPO" log --format=%s --since=$SINCE | grep -qE "(^|\+ )PL-AUD(:| \+)" && [ -f "$HERE/../inputs/audit/${id#PL-AUD-}.md" ]; then state=DONE
  elif git -C "$d" rev-parse -q --verify "$BR" >/dev/null 2>&1 &&
       git -C "$d" log "$BR" --since=$SINCE --format=%s | grep -qE "$pat"; then state=DONE
  elif git -C "$d" log "$(defbr "$d")" --since=$SINCE --format=%s 2>/dev/null | grep -qE "$pat"; then state=DONE-MERGED
  fi
  case $state in DONE*) done=$((done+1));; esac
  printf '%-10s %-3s %-22s %-11s %s\n' "$id" "$ms" "$repo" "$state" "${title:0:70}"
done < "$HERE/items.tsv"
echo "---- $done / $total done"
for r in $(cut -f3 "$HERE/items.tsv" | tail -n +2 | sort -u); do
  printf '%-22s branch=%-30s dirty=%s\n' "$r" "$(git -C "$GIT/$r" branch --show-current 2>/dev/null)" "$(git -C "$GIT/$r" status --porcelain 2>/dev/null | wc -l)"
done
printf 'LibKa0s tag v1.137.0: %s\n' "$(git -C "$GIT/LibKa0s" rev-parse -q --verify 'refs/tags/v1.137.0' >/dev/null && echo present || echo absent)"
