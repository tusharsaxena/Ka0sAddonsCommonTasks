#!/usr/bin/env bash
# Progress from git alone. Done = a commit whose subject starts "<ID>: " (or carries "<ID> + " / "+ <ID>:")
# on the run branch or, after merge, on the default branch; or a row in exceptions.tsv.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
PLAN_REPO="$(cd "$HERE/../../.." && pwd)"; GIT="${KA0S_GIT:-$(cd "$PLAN_REPO/.." && pwd)}"
BR=feat/2026-12-30-rating-master
SINCE=2026-12-30T00:00
defbr() { git -C "$1" symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##' || echo master; }
done=0; total=0
while IFS=$'\t' read -r id ms repo title deps rest; do
  [ "$id" = id ] && continue
  total=$((total+1)); d="$GIT/$repo"; [ "$repo" = Ka0sAddonsCommonTasks ] && d="$PLAN_REPO"; state=TODO; pat="(^|\+ )$id(:| \+)"
  if cut -f1 "$HERE/exceptions.tsv" | grep -qx "$id"; then state=DONE-EXC
  elif git -C "$d" rev-parse -q --verify "$BR" >/dev/null 2>&1 &&
       git -C "$d" log $(git -C "$d" for-each-ref --format="%(refname)" "refs/heads/$BR" refs/heads/build/2026-12-30-rating-master) --since=$SINCE --format=%s | grep -qE "$pat"; then state=DONE
  elif git -C "$d" log "$(defbr "$d")" --since=$SINCE --format=%s 2>/dev/null | grep -qE "$pat"; then state=DONE-MERGED
  fi
  case $state in DONE*) done=$((done+1));; esac
  printf '%-34s %-3s %-30s %-11s %s\n' "$id" "$ms" "$repo" "$state" "${title:0:60}"
done < "$HERE/items.tsv"
echo "---- $done / $total done"
for r in $(cut -f3 "$HERE/items.tsv" | tail -n +2 | sort -u); do
  printf '%-30s branch=%-36s dirty=%s\n' "$r" "$(git -C "$GIT/$r" branch --show-current 2>/dev/null)" "$(git -C "$GIT/$r" status --porcelain 2>/dev/null | wc -l)"
done
printf "GitHub repo RatingMaster: %s
" "$(gh repo view tusharsaxena/RatingMaster --json visibility -q .visibility 2>/dev/null || echo unknown)"
