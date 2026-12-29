#!/usr/bin/env bash
# Progress for 2026-12-29-ISSUE_BATCH_2, computed from git alone.
#   resume-state.sh              every item, then the ready list
#   resume-state.sh M1 | <Repo>  only that milestone or repo
# DONE: a commit whose subject opens "<ID>: " (or "<ID> + <ID>: ") is on the run branch, or on master after
# the merge, in the repo that owns it; or plan-data/exceptions.tsv lists the id.
# ready: not done, and every dependency is done.
set -u
HERE=$(cd "$(dirname "$0")" && pwd); GIT=$(cd "$HERE/../../../.." && pwd); BR=feat/2026-12-29-issue-batch-2
filter=${1:-}; declare -A DONE=() LOG=()
while IFS=$'\t' read -r id ms repo rest; do
  [ "$id" = id ] && continue
  if [ -z "${LOG[$repo]+x}" ]; then
    ref=$BR; git -C "$GIT/$repo" rev-parse -q --verify "$ref" >/dev/null 2>&1 || ref=master
    LOG[$repo]=$(git -C "$GIT/$repo" log "$ref" --since=2026-12-29T20:30:00 --format=%s 2>/dev/null)
  fi
  if grep -qE "^([A-Z0-9-]+ \+ )*$id( \+ [A-Z0-9-]+)*: " <<<"${LOG[$repo]}" \
     || grep -q "^$id"$'\t' "$HERE/exceptions.tsv"; then DONE[$id]=1; fi
done < "$HERE/items.tsv"
total=0; ready=""
while IFS=$'\t' read -r id ms repo title deps rest; do
  [ "$id" = id ] && continue; total=$((total+1)); st=waits
  if [ -n "${DONE[$id]:-}" ]; then st=DONE; else
    ok=1; [ "$deps" = - ] || for d in ${deps//,/ }; do [ -n "${DONE[$d]:-}" ] || ok=0; done
    [ $ok = 1 ] && { st=ready; ready="$ready $id"; }
  fi
  [ -n "$filter" ] && [ "$filter" != "$ms" ] && [ "$filter" != "$repo" ] && continue
  printf '%-5s %-3s %-28s %-8s %s\n' "$st" "$ms" "$repo" "$id" "${title:0:80}"
done < "$HERE/items.tsv"
echo "---- ${#DONE[@]} / $total done"; echo "ready:${ready:- none}"
for repo in "${!LOG[@]}"; do
  n=$(git -C "$GIT/$repo" status --porcelain 2>/dev/null | wc -l); b=$(git -C "$GIT/$repo" branch --show-current)
  [ "$n" != 0 ] && echo "dirty: $repo ($n files, on $b)"
done
exit 0
