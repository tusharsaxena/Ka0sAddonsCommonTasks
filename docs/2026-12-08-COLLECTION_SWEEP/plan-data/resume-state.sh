#!/usr/bin/env bash
# Progress of the 2026-12-08 collection sweep, computed from git only.
# An item is done when its repo (run branch or master) has a commit whose subject starts "<ID>: "
# (or "<ID> + <ID2>: ", or "<ID>-<suffix>: " for multi-commit items such as RV-<repo>-A1), or when
# exceptions.tsv has a row for it. Only commits after the run's base (base.tsv: each repo's branch point) count.
G=/mnt/d/Profile/Users/Tushar/Documents/GIT; B=feat/2026-12-08-collection-sweep; D=$(cd "$(dirname "$0")" && pwd)
done=0; tot=0
declare -A LOG
while IFS=$'\t' read -r id m repo sev route title deps; do
  [ "$id" = id ] && continue; tot=$((tot+1)); hit=0
  if [ -z "${LOG[$repo]+x}" ]; then
    base=$(awk -v r="$repo" '$1==r{print $2}' "$D/base.tsv")
    LOG[$repo]=$( { git -C "$G/$repo" log --format=%s "$base..$B" 2>/dev/null; git -C "$G/$repo" log --format=%s "$base..master" 2>/dev/null; } )
  fi
  grep -qE "(^|\+ )$id(-[A-Za-z0-9]+)?( \+ [A-Za-z0-9-]+)*: " <<<"${LOG[$repo]}" && hit=1
  cat "$D"/exceptions.tsv "$D"/exceptions/*.tsv 2>/dev/null | grep -q "^$id"$'\t' && hit=1
  [ $hit = 1 ] && done=$((done+1)) || echo "OPEN $m $id $repo"
done < "$D/items.tsv"
echo "TOTAL $done/$tot"
for r in $(cut -f3 "$D/items.tsv" | tail -n +2 | sort -u) Ka0sAddonsCommonTasks; do
  p=$G/$r; s=$(git -C "$p" status --porcelain | wc -l); [ "$s" != 0 ] && echo "DIRTY $r $s"
  b=$(git -C "$p" branch --show-current); [ "$b" != "$B" ] && [ "$b" != master ] && echo "BRANCH $r $b"
done
