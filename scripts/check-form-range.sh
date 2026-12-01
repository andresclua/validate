#!/bin/sh
# Runs scripts/check-form-range.html in headless Chrome and prints its PASS/FAIL report.
cd "$(dirname "$0")/.." || exit 1
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT=$("$CHROME" --headless --disable-gpu --allow-file-access-from-files --virtual-time-budget=3000 --dump-dom "file://$PWD/scripts/check-form-range.html" 2>/dev/null | sed -n '/<pre id="out">/,/<\/pre>/p' | sed 's/<[^>]*>//g')
echo "$OUT"
case "$OUT" in PASS*) exit 0 ;; *) exit 1 ;; esac
