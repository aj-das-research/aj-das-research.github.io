#!/usr/bin/env bash
# Print the CV page to PDF: full and one-page, English and Chinese.
# Run from the repository root after `next build` (the script builds first).
# Writes public/cv.pdf, cv-1page.pdf, cv-chinese.pdf and cv-1page-chinese.pdf.
# Set WORK=<folder> to leave the PDFs in that folder instead of public/.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT="${PORT:-8791}"
export PATH="/opt/homebrew/opt/node@24/bin:$PATH"

node node_modules/.bin/next build >/dev/null
(cd out && python3 -m http.server "$PORT" >/dev/null 2>&1) &
server=$!
trap 'kill $server 2>/dev/null || true' EXIT
sleep 1
profile=$(mktemp -d)
work="${WORK:-$(mktemp -d)}"; mkdir -p "$work"

# Chrome prints into a scratch folder; the files are then copied into public/
# so they carry no browser download attributes.
print() { # lang view output
  for attempt in 1 2 3; do
    "$CHROME" --headless=new --disable-gpu --user-data-dir="$profile" \
      --no-pdf-header-footer --virtual-time-budget=15000 \
      --print-to-pdf="$work/$3" \
      "http://localhost:$PORT/cv/?lang=$1&view=$2" >/dev/null 2>&1
    [ "$(wc -c <"$work/$3")" -gt 20000 ] && break
  done
  [ "$(wc -c <"$work/$3")" -gt 20000 ] || { echo "empty PDF: $3" >&2; exit 1; }
  if [ -z "${WORK:-}" ]; then rm -f "public/$3" && cp "$work/$3" "public/$3"; fi
  echo "$3"
}
print en full cv.pdf
print en short cv-1page.pdf
print zh full cv-chinese.pdf
print zh short cv-1page-chinese.pdf
rm -rf "$profile"; [ -n "${WORK:-}" ] || rm -rf "$work"
