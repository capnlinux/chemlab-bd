#!/usr/bin/env bash

set -Eeuo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

run_check() {
    local title="$1"
    shift

    echo
    echo "========================================"
    echo "$title"
    echo "========================================"

    "$@"

    echo "PASS: $title"
}

cd "$ROOT"

run_check "ELEMENT PROFILE VALIDATION" \
    python3 tools/validate_element_profiles.py

run_check "SOURCE REGISTRY VALIDATION" \
    python3 tools/validate_source_registry.py

run_check "PERIODIC TABLE VALIDATION" \
    python3 tools/validate_periodic_table.py

run_check "LEARNING CONTENT VALIDATION" \
    python3 tools/validate_learning_content.py

run_check "PYTHON TEST SUITE" \
    python3 -m unittest discover -s tests -v

cd "$ROOT/frontend"

run_check "FRONTEND LINT" \
    npm run lint

run_check "PRODUCTION BUILD" \
    npm run build

echo
echo "========================================"
echo "ALL VALIDATION CHECKS PASSED"
echo "========================================"
