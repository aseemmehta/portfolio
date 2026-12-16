#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
DEST="${1:-../portfolio}"
[ -d "$DEST/.git" ] || { echo "No git repo found at $DEST"; exit 1; }

PII_REGEX='[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}|\+[0-9]{1,3}[ -]?[0-9]{4,5}[ -]?[0-9]{5,6}|(\([0-9]{3}\)[ .-]?|[0-9]{3}[ .-])[0-9]{3}[ .-][0-9]{4}|[0-9]{5}[ -][0-9]{5}|[0-9]{10,}'

if grep -rnEi "$PII_REGEX" site/src site/index.html site/README.md; then
  echo "Possible personal data found above. Fix it before publishing."
  exit 1
fi

rsync -a --delete --exclude .git --exclude .gitattributes --exclude node_modules --exclude dist --exclude .env --exclude 'LICENSE*' site/ "$DEST"/
cd "$DEST" && git status --short
echo "Review the changes above, then: git add -A && git commit -m 'Update site' && git push"