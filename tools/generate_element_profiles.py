#!/usr/bin/env python3
"""Generate minimal draft profiles for elements without existing profiles."""

import argparse
import json
import re
import sys
from pathlib import Path

ELEMENT_DIR = Path("chemistry-data/periodic-table/elements")
PROFILE_DIR = Path("chemistry-data/periodic-table/profiles")
ELEMENT_ID_PATTERN = re.compile(r"element-\d{3}\Z")


def load_elements():
    records = []
    seen_ids = set()

    for path in sorted(ELEMENT_DIR.glob("element-*.json")):
        try:
            record = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            raise RuntimeError(f"Cannot read {path}: {exc}") from exc

        if not isinstance(record, dict):
            raise RuntimeError(f"Invalid element record: {path}")

        element_id = record.get("element_id")

        if not isinstance(element_id, str):
            raise RuntimeError(f"Missing element_id: {path}")

        if not ELEMENT_ID_PATTERN.fullmatch(element_id):
            raise RuntimeError(f"Invalid element_id {element_id!r}: {path}")

        if path.stem != element_id:
            raise RuntimeError(
                f"Element filename does not match element_id: {path}"
            )

        if element_id in seen_ids:
            raise RuntimeError(f"Duplicate element_id: {element_id}")

        seen_ids.add(element_id)
        records.append(element_id)

    if not records:
        raise RuntimeError(f"No element records found in {ELEMENT_DIR}")

    return records


def build_profile(element_id):
    return {
        "profile_id": f"{element_id}-profile",
        "element_id": element_id,
        "verification_status": "not_reviewed",
        "publication_status": "draft",
    }


def main():
    parser = argparse.ArgumentParser(
        description="Generate missing element profile skeletons."
    )
    parser.add_argument(
        "--write",
        action="store_true",
        help="Create missing profiles. Without this flag, perform a dry run.",
    )
    args = parser.parse_args()

    if not ELEMENT_DIR.is_dir():
        raise RuntimeError(f"Missing element directory: {ELEMENT_DIR}")

    if not PROFILE_DIR.is_dir():
        raise RuntimeError(f"Missing profile directory: {PROFILE_DIR}")

    element_ids = load_elements()
    targets = []

    for element_id in element_ids:
        profile = build_profile(element_id)
        path = PROFILE_DIR / f"{profile['profile_id']}.json"

        if not path.exists():
            targets.append((path, profile))

    print(f"Element records found: {len(element_ids)}")
    print(f"Existing profiles preserved: {len(element_ids) - len(targets)}")
    print(f"Missing profiles: {len(targets)}")

    if not targets:
        print("Nothing to generate.")
        return

    # Preflight every target before creating any file.
    conflicts = [path for path, _ in targets if path.exists()]
    if conflicts:
        raise RuntimeError(
            "Preflight failed; target files already exist:\n"
            + "\n".join(str(path) for path in conflicts)
        )

    if not args.write:
        print("\nDRY RUN: no files created.")
        print("Run with --write to create these profiles.")
        for path, _ in targets[:10]:
            print(f"  {path}")
        if len(targets) > 10:
            print(f"  ... and {len(targets) - 10} more")
        return

    created = []

    try:
        for path, profile in targets:
            with path.open("x", encoding="utf-8") as handle:
                created.append(path)
                json.dump(profile, handle, indent=2, ensure_ascii=False)
                handle.write("\n")
    except Exception:
        for path in reversed(created):
            path.unlink(missing_ok=True)
        raise

    print(f"\nCREATED: {len(created)} profile skeletons")
    print("Verification status: not_reviewed")
    print("Publication status: draft")
    print("Existing profiles were not modified.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
