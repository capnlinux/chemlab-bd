#!/usr/bin/env python3
"""Import curated, source-backed physical properties into element profiles."""

import argparse
import json
import os
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROFILE_DIR = ROOT / "chemistry-data/periodic-table/profiles"
ELEMENT_DIR = ROOT / "chemistry-data/periodic-table/elements"
SOURCE_DIR = ROOT / "chemistry-data/sources/records"
CATALOGUE = ROOT / "chemistry-data/architecture/element-property-catalogue.json"

REFERENCE_ROLES = {
    "primary_curriculum_source",
    "supporting_source",
    "scientific_clarification",
    "historical_reference",
}
VALUE_TYPES = {"quantitative", "qualitative", "estimated", "range"}

def read_json(path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise ValueError(f"Cannot read {path}: {exc}") from exc

def load_sources():
    ids = set()
    for path in SOURCE_DIR.glob("*.json"):
        record = read_json(path)
        if not isinstance(record, dict):
            raise ValueError(f"Invalid source record: {path}")
        source_id = record.get("source_id")
        if not isinstance(source_id, str) or path.stem != source_id:
            raise ValueError(f"Invalid source ID or filename: {path}")
        if source_id in ids:
            raise ValueError(f"Duplicate source ID: {source_id}")
        ids.add(source_id)
    return ids

def validate_property(prop, catalogue, source_ids, element_id):
    if not isinstance(prop, dict):
        raise ValueError(f"{element_id}: property must be an object")

    required = {
        "property_id", "property_name", "value", "value_type",
        "source_references",
    }
    allowed = required | {"unit", "conditions", "notes"}
    missing = required - prop.keys()
    unexpected = prop.keys() - allowed

    if missing:
        raise ValueError(f"{element_id}: missing property fields: {sorted(missing)}")
    if unexpected:
        raise ValueError(f"{element_id}: unexpected property fields: {sorted(unexpected)}")

    for field in ("property_id", "property_name", "value"):
        if not isinstance(prop[field], str) or not prop[field].strip():
            raise ValueError(f"{element_id}: {field} must be a non-empty string")

    value_type = prop["value_type"]
    if value_type not in VALUE_TYPES:
        raise ValueError(f"{element_id}: invalid value_type {value_type!r}")

    unit = prop.get("unit")
    if value_type == "qualitative":
        if "unit" in prop:
            raise ValueError(f"{element_id}: qualitative property must not have a unit")
    elif not isinstance(unit, str) or not unit.strip():
        raise ValueError(f"{element_id}: {value_type} property requires a unit")

    catalogue_entry = catalogue.get(prop["property_id"])
    if catalogue_entry:
        if value_type != catalogue_entry["value_type"]:
            raise ValueError(
                f"{element_id}: {prop['property_id']} expects "
                f"value_type {catalogue_entry['value_type']!r}"
            )
        canonical = catalogue_entry.get("canonical_unit")
        if canonical and unit != canonical:
            raise ValueError(
                f"{element_id}: {prop['property_id']} requires canonical "
                f"unit {canonical!r}, received {unit!r}"
            )
        if catalogue_entry.get("conditions_required") and not prop.get("conditions"):
            raise ValueError(
                f"{element_id}: {prop['property_id']} requires measurement conditions"
            )

    for field in ("conditions", "notes"):
        if field in prop and (
            not isinstance(prop[field], str) or not prop[field].strip()
        ):
            raise ValueError(f"{element_id}: {field} must be a non-empty string")

    refs = prop["source_references"]
    if not isinstance(refs, list) or not refs:
        raise ValueError(f"{element_id}: at least one source reference is required")

    for ref in refs:
        if not isinstance(ref, dict) or set(ref) - {"source_id", "reference_role", "printed_page", "pdf_page", "notes"}:
            raise ValueError(f"{element_id}: malformed source reference")
        source_id = ref.get("source_id")
        if source_id not in source_ids:
            raise ValueError(f"{element_id}: unknown source ID {source_id!r}")
        if ref.get("reference_role") not in REFERENCE_ROLES:
            raise ValueError(f"{element_id}: invalid reference role")
        for page_field in ("printed_page", "pdf_page"):
            if page_field in ref and (
                isinstance(ref[page_field], bool)
                or not isinstance(ref[page_field], int)
                or ref[page_field] < 1
            ):
                raise ValueError(f"{element_id}: {page_field} must be a positive integer")
        if "notes" in ref and (
            not isinstance(ref["notes"], str) or not ref["notes"].strip()
        ):
            raise ValueError(f"{element_id}: reference notes must be non-empty")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, help="Curated property batch JSON")
    parser.add_argument("--write", action="store_true", help="Apply changes; default is dry-run")
    args = parser.parse_args()

    batch = read_json(Path(args.input))
    if not isinstance(batch, dict) or not isinstance(batch.get("records"), list):
        raise ValueError("Input must contain a records array")

    catalogue_data = read_json(CATALOGUE)
    catalogue = {
        item["property_id"]: item for item in catalogue_data.get("properties", [])
    }
    source_ids = load_sources()

    element_ids = {
        read_json(path).get("element_id")
        for path in ELEMENT_DIR.glob("element-*.json")
    }
    plans = []
    seen_elements = set()

    for item in batch["records"]:
        if not isinstance(item, dict):
            raise ValueError("Each batch record must be an object")
        if set(item) != {"element_id", "physical_properties"}:
            raise ValueError("Each record requires only element_id and physical_properties")

        element_id = item["element_id"]
        if element_id not in element_ids:
            raise ValueError(f"Unknown element ID: {element_id}")
        if element_id in seen_elements:
            raise ValueError(f"Duplicate element in batch: {element_id}")
        seen_elements.add(element_id)

        path = PROFILE_DIR / f"{element_id}-profile.json"
        if not path.is_file():
            raise ValueError(f"Missing profile: {path}")

        profile = read_json(path)
        if profile.get("element_id") != element_id:
            raise ValueError(f"Profile identity mismatch: {path}")

        existing = profile.get("physical_properties", [])
        if not isinstance(existing, list):
            raise ValueError(f"physical_properties is not a list: {path}")

        existing_ids = {
            p.get("property_id") for p in existing if isinstance(p, dict)
        }
        additions = []

        if not isinstance(item["physical_properties"], list):
            raise ValueError(f"{element_id}: physical_properties must be a list")

        for prop in item["physical_properties"]:
            validate_property(prop, catalogue, source_ids, element_id)
            prop_id = prop["property_id"]
            if prop_id in existing_ids:
                raise ValueError(f"{element_id}: duplicate property ID {prop_id}")
            existing_ids.add(prop_id)

            imported = dict(prop)
            imported["verification_status"] = "source_identified"
            imported["publication_status"] = "draft"
            additions.append(imported)

        profile["physical_properties"] = existing + additions
        plans.append((path, profile, len(additions)))

    print(f"Batch records: {len(plans)}")
    print(f"Properties to import: {sum(count for _, _, count in plans)}")
    for path, _, count in plans:
        print(f"  {path.name}: {count} properties")

    if not args.write:
        print("\nDRY RUN: no files changed. Use --write to apply.")
        return

    # Preflight all destinations before creating temporary files.
    for path, _, _ in plans:
        if not path.is_file():
            raise ValueError(f"Target disappeared before write: {path}")

    originals = {path: path.read_bytes() for path, _, _ in plans}
    temp_paths = []
    replaced = []

    try:
        for path, profile, _ in plans:
            fd, temp_name = tempfile.mkstemp(
                prefix=f".{path.stem}.", suffix=".tmp", dir=path.parent
            )
            temp_path = Path(temp_name)
            temp_paths.append(temp_path)
            with os.fdopen(fd, "w", encoding="utf-8") as handle:
                json.dump(profile, handle, indent=2, ensure_ascii=False)
                handle.write("\n")
                handle.flush()
                os.fsync(handle.fileno())

        for (path, _, _), temp_path in zip(plans, temp_paths):
            os.replace(temp_path, path)
            replaced.append(path)

    except Exception:
        for path in reversed(replaced):
            fd, restore_name = tempfile.mkstemp(
                prefix=f".{path.stem}.restore.", dir=path.parent
            )
            with os.fdopen(fd, "wb") as handle:
                handle.write(originals[path])
                handle.flush()
                os.fsync(handle.fileno())
            os.replace(restore_name, path)
        raise
    finally:
        for temp_path in temp_paths:
            temp_path.unlink(missing_ok=True)

    print(f"\nIMPORTED: {sum(count for _, _, count in plans)} properties")
    print("All imported properties remain source_identified / draft.")

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
