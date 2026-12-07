#!/bin/bash
# Ship the current Delta Connect page: commit everything and push to main.
#
# Usage:
#   ./ship.sh                       # commit with a dated message
#   ./ship.sh "Add March webinar"   # commit with your own message
#
# The page is now plain HTML (index.html + assets/). Edit events in
# assets/events.js. Don't paste a Claude Design export over index.html:
# that would replace the whole events page.
set -e
cd "$(dirname "$0")"

if [ -n "$1" ] && [ -f "$1" ] && [[ "$1" == *.html ]]; then
  echo "❌ ship.sh no longer copies an exported HTML file over index.html."
  echo "   Edit index.html / assets/events.js directly, then run ./ship.sh"
  exit 1
fi

git add -A
if git diff --cached --quiet; then
  echo "Nothing to ship — no changes."
  exit 0
fi

git commit -q -m "${1:-Update events page ($(date '+%Y-%m-%d %H:%M'))}"
git push -q
echo "✅ Pushed. Netlify will deploy in ~1–2 minutes."
