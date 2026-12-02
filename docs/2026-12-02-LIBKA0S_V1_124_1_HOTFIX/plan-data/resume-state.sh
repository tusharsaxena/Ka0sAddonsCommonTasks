#!/usr/bin/env bash
# Progress of the 2026-12-02 LibKa0s v1.124.1 hotfix run, computed from git only.
G=/mnt/d/Profile/Users/Tushar/Documents/GIT; B=fix/2026-12-02-libka0s-v1-124-1; D=$(cd "$(dirname "$0")" && pwd)
done=0; tot=0
while IFS=$'\t' read -r id m repo title; do [ "$id" = id ] && continue; tot=$((tot+1)); hit=0
  if [ "$id" = LK-1241 ]; then git -C "$G/LibKa0s" rev-parse -q --verify refs/tags/v1.124.1 >/dev/null && hit=1
  else for ref in "master..$B" master; do git -C "$G/$repo" log --format=%s "$ref" 2>/dev/null | grep -q "^$id: " && hit=1; done; fi
  grep -q "^$id"$'\t' "$D/exceptions.tsv" && hit=1
  [ $hit = 1 ] && done=$((done+1)) || echo "OPEN $m $id $repo"; done < "$D/items.tsv"
echo "TOTAL $done/$tot"
