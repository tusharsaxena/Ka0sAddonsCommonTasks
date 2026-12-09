#!/bin/bash
# Prints per-repo phase state from git (commits + ka0s-review notes since base.tsv). Read-only.
G=/mnt/d/Profile/Users/Tushar/Documents/GIT; D=$(cd "$(dirname "$0")" && pwd)
printf '%-30s %-6s %-6s %-6s %-6s %-6s\n' repo SR TS LG DOC AT
while IFS=$'\t' read -r repo base; do
  case $repo in dev-copilot|Ka0sAddonsCommonTasks|WowAddonStandards|LibKa0s) continue;; esac
  notes=$(git -C $G/$repo log --notes=ka0s-review --format='%s%n%N' $base..HEAD 2>/dev/null)
  st() { if grep -q "$1 review: pass" <<< "$notes"; then echo done; elif grep -q "^$1: " <<< "$notes"; then echo part; else echo open; fi; }
  at=$(grep -q '^AT: ' <<< "$notes" && echo done || echo open)
  printf '%-30s %-6s %-6s %-6s %-6s %-6s\n' $repo $(st SR) $(st TS) $(st LG) $( (grep -q 'DOC review: pass' <<< "$notes" && echo done) || (grep -qE '^(SD|RM): ' <<< "$notes" && echo part) || echo open) $at
done < $D/base.tsv
