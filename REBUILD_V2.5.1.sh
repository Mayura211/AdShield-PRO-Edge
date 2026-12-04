#!/usr/bin/env bash
# Copy this script to the extracted AdShield_PRO_V2.5.1_SOURCE_CANDIDATE.zip root.
# Tested with Node 22.16.0 on Linux. Requires bash, Python 3, jq, zip and normal shell utilities.
set -euo pipefail
cd "$(dirname "$0")"
ROOT="$PWD"
test -f "$ROOT/snapshots/index.json"
test -f "$ROOT/uBlock/tools/make-mv3.sh"
# The captured inputs already contain the two applied source filter modifications.
# Do not run patch_filters.py a second time.
python3 - <<'PY'
import hashlib,json,pathlib
root=pathlib.Path('.')
idx=json.loads((root/'snapshots/index.json').read_text())
expected=json.loads((root/'snapshot-sha256.json').read_text())
assert set(idx)==set(expected)
for url,p in idx.items():
    assert hashlib.sha256((root/'snapshots'/p).read_bytes()).hexdigest()==expected[url],url
print(f'Verified {len(idx)} captured source inputs')
PY
export ADSHIELD_SNAPSHOTS="$ROOT/snapshots" ADSHIELD_ONLINE=0
export NODE_OPTIONS="--import=$ROOT/frozen-fetch.mjs"
(cd uBlock; bash tools/make-mv3.sh edge 2026.1205.1) 2>&1 | tee rebuild-offline.log
unset NODE_OPTIONS
python3 finish_candidate.py uBlock/dist/build/uBOLite.edge
echo 'See output/ for the rebuilt test extension and file hashes.'
echo 'Compiler-generated random identifiers may differ; source and filtering logic are unchanged by those identifiers.'
