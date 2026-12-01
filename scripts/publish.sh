#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
repository='ishaanbhadouria/ishaanbhadouria.github.io'
repository_url="https://github.com/$repository.git"
if ! gh auth status --hostname github.com >/dev/null 2>&1; then
  gh auth login --hostname github.com --git-protocol https --web --scopes workflow
fi
account=$(gh api user --jq .login)
if [ "$account" != 'ishaanbhadouria' ]; then
  echo 'Please select the ishaanbhadouria GitHub account, then run this script again.' >&2
  exit 1
fi
gh auth setup-git --hostname github.com
npm run build
npm test
if git remote get-url origin >/dev/null 2>&1; then
  if [ "$(git remote get-url origin)" != "$repository_url" ]; then
    echo 'Origin does not match the approved website repository. Stopping.' >&2
    exit 1
  fi
else
  git remote add origin "$repository_url"
fi
# No force push. A conflicting remote history stops publication safely.
git push --set-upstream origin main
if ! gh api "repos/$repository/pages" >/dev/null 2>&1; then
  gh api --method POST "repos/$repository/pages" -f build_type=workflow >/dev/null
else
  gh api --method PUT "repos/$repository/pages" -f build_type=workflow >/dev/null
fi
gh workflow run deploy.yml --repo "$repository" --ref main
echo 'Publication submitted. Check the Deploy personal website workflow:'
echo "https://github.com/$repository/actions"
echo 'Expected website after a successful deployment: https://ishaanbhadouria.github.io/'
echo 'No billing or paid services were enabled.'
