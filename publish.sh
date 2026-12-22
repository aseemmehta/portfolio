#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
DEST="${1:-../../portfolio}"
[ -d "$DEST/.git" ] || { echo "No git repo found at $DEST"; exit 1; }

# Phone pattern uses digit boundaries so SVG path coordinates (e.g. "1010 422 1120")
# are not mistaken for phone numbers.
PII_REGEX='[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|\+[0-9]{1,3}[ -]?[0-9]{4,5}[ -]?[0-9]{5,6}|(^|[^0-9])(\([0-9]{3}\)[ .-]?|[0-9]{3}[ .-])[0-9]{3}[ .-][0-9]{4}([^0-9]|$)|(^|[^0-9])[0-9]{5}[ -][0-9]{5}([^0-9]|$)|(^|[^0-9])[0-9]{10,}([^0-9]|$)'

# Scan publishable text files (skip binaries). Keep patterns tight to avoid SVG/path false positives.
if grep -rnEI --binary-files=without-match --exclude='.DS_Store' --exclude-dir='images' "$PII_REGEX" src index.html README.md vite.config.js package.json public; then
  echo "Possible personal data found above. Fix it before publishing."
  exit 1
fi

rsync -a --delete --exclude .git --exclude .gitattributes --exclude node_modules --exclude dist --exclude .env --exclude '.env.*' --exclude 'LICENSE*' ./ "$DEST"/
cd "$DEST" && git status --short
echo "Review the changes above, then: git add -A && git commit -m 'Update site' && git push"
