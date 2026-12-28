#!/usr/bin/env bash
# Copy only the files that ship to users (matches the release zip layout) into $1/team-section.
# Used by CI for PHP lint and Plugin Check, so dev files (src, node_modules, zips) are not scanned.
set -euo pipefail

OUT="${1:?usage: stage-dist.sh <out-dir>}/team-section"
SRC="$(cd "$(dirname "$0")/../.." && pwd)"

rm -rf "$OUT"
mkdir -p "$OUT"

for item in index.php uninstall.php readme.txt assets build includes languages; do
	if [ -e "$SRC/$item" ]; then
		cp -R "$SRC/$item" "$OUT/"
	else
		echo "::error::stage-dist: $item not found"
		exit 1
	fi
done

echo "Staged dist at $OUT"
find "$OUT" -maxdepth 1 | sort
