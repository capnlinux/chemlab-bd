#!/usr/bin/env python3

import argparse
import json
import re
import sys
from decimal import Decimal, InvalidOperation
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]

ELEMENTS_DIR = ROOT / "chemistry-data" / "periodic-table" / "elements"
SOURCE_RECORDS_DIR = ROOT / "chemistry-data" / "sources" / "records"

NATURAL_OCCURRENCE_STATUSES = {
    "established",
    "trace",
    "not_established",
    "uncertain",
}

ELEMENT_CATEGORIES = {
    "alkali_metal",
    "alkaline_earth_metal",
    "transition_metal",
    "post_transition_metal",
    "metalloid",
    "reactive_nonmetal",
    "halogen",
    "noble_gas",
    "lanthanoid",
    "actinoid",
    "unknown",
}

VERIFICATION_STATUSES = {
    "not_reviewed",
    "source_identified",
    "image_verification_pending",
    "scientific_review_pending",
    "clarification_required",
    "verified",
}

SOURCE_ID_PATTERN = re.compile(r"^src-[a-z0-9]+(?:-[a-z0-9]+)*$")

PUBLICATION_STATUSES = {
    "draft",
    "in_development",
    "ready_for_review",
    "published",
    "withdrawn",
}

REFERENCE_ROLES = {
    "primary_curriculum_source",
    "supporting_source",
    "scientific_clarification",
    "historical_reference",
}

REQUIRED_FIELDS = {
    "element_id",
    "atomic_number",
    "symbol",
    "name_en",
    "name_bn",
    "group",
    "period",
    "block",
    "element_category",
    "standard_atomic_weight",
    "source_references",
    "verification_status",
    "publication_status",
}

OPTIONAL_FIELDS = {
    "natural_occurrence_status",
    "representative_mass_number",
    "electron_configuration",
    "shell_distribution",
    "discovery_information",
    "notes",
}

WEIGHT_FIELDS = {
    "single_value": {"status", "value"},
    "interval": {"status", "lower", "upper"},
    "not_assigned": {"status"},
}

REFERENCE_REQUIRED_FIELDS = {
    "source_id",
    "reference_role",
}

REFERENCE_OPTIONAL_FIELDS = {
    "printed_page",
    "pdf_page",
    "notes",
}

errors = []
warnings = []


def error(location, message):
    errors.append(f"{location}: ERROR: {message}")


def warning(location, message):
    warnings.append(f"{location}: WARNING: {message}")


def is_integer(value):
    return isinstance(value, int) and not isinstance(value, bool)


def is_nonempty_string(value):
    return isinstance(value, str) and bool(value.strip())


def load_json_files(directory, label):
    records = []

    if not directory.exists():
        warning(str(directory), f"{label} directory does not exist.")
        return records

    for path in sorted(directory.glob("*.json")):
        try:
            with path.open(encoding="utf-8") as handle:
                records.append((path, json.load(handle)))
        except (OSError, json.JSONDecodeError) as exc:
            error(path.name, f"Could not read valid JSON: {exc}")

    return records


def load_source_ids(directory):
    source_ids = set()

    for path, record in load_json_files(directory, "Source records"):
        if not isinstance(record, dict):
            error(path.name, "Source record must be a JSON object.")
            continue

        source_id = record.get("source_id")

        if not is_nonempty_string(source_id):
            error(path.name, "Source record has no valid source_id.")
            continue

        if not SOURCE_ID_PATTERN.fullmatch(source_id):
            error(path.name, "Source ID must follow the src-lowercase-hyphenated format.")
            continue

        if path.stem != source_id:
            error(path.name, "Source filename must match source_id.")

        if source_id in source_ids:
            error(path.name, f"Duplicate source_id: {source_id}")

        source_ids.add(source_id)

    return source_ids


def validate_weight(location, weight):
    if not isinstance(weight, dict):
        error(location, "standard_atomic_weight must be a JSON object.")
        return

    status = weight.get("status")

    if status not in WEIGHT_FIELDS:
        error(location, f"Invalid atomic-weight status: {status!r}")
        return

    expected = WEIGHT_FIELDS[status]

    if set(weight) != expected:
        error(
            location,
            f"Fields for weight status {status!r} must be exactly "
            f"{sorted(expected)}.",
        )
        return

    if status == "not_assigned":
        return

    values = []

    for field in sorted(expected - {"status"}):
        value = weight[field]

        if not isinstance(value, str) or not re.fullmatch(
            r"\d+(?:\.\d+)?", value
        ):
            error(location, f"Atomic-weight {field} must be a decimal string.")
            return

        try:
            decimal_value = Decimal(value)
        except InvalidOperation:
            error(location, f"Invalid atomic-weight value in {field}.")
            return

        if not decimal_value.is_finite() or decimal_value <= 0:
            error(location, f"Atomic-weight {field} must be greater than zero.")
            return

        values.append(decimal_value)

    if status == "interval" and len(values) == 2 and values[0] > values[1]:
        error(location, "Atomic-weight interval lower value exceeds upper value.")


def validate_electron_configuration(location, configuration):
    if not isinstance(configuration, dict):
        error(location, "electron_configuration must be a JSON object.")
        return

    expected = {"state", "notation", "value"}

    if set(configuration) != expected:
        error(
            location,
            f"electron_configuration fields must be exactly {sorted(expected)}.",
        )

    if configuration.get("state") != "ground_state_neutral_atom":
        error(location, "Unsupported electron-configuration state.")

    if configuration.get("notation") not in {
        "full_orbital_notation",
        "noble_gas_shorthand",
    }:
        error(location, "Invalid electron-configuration notation.")

    if not is_nonempty_string(configuration.get("value")):
        error(location, "Electron-configuration value must be non-empty.")


def validate_reference(location, reference, index, source_ids):
    ref_location = f"{location} [source_references[{index}]]"

    if not isinstance(reference, dict):
        error(ref_location, "Reference must be a JSON object.")
        return

    allowed = REFERENCE_REQUIRED_FIELDS | REFERENCE_OPTIONAL_FIELDS

    missing = REFERENCE_REQUIRED_FIELDS - set(reference)
    unexpected = set(reference) - allowed

    for field in sorted(missing):
        error(ref_location, f"Missing required field: {field}")

    for field in sorted(unexpected):
        error(ref_location, f"Unexpected field: {field}")

    source_id = reference.get("source_id")

    if not is_nonempty_string(source_id):
        error(ref_location, "source_id must be a non-empty string.")
    elif not SOURCE_ID_PATTERN.fullmatch(source_id):
        error(ref_location, "Invalid source_id format.")
    elif source_id not in source_ids:
        error(ref_location, f"Unknown source_id: {source_id}")

    role = reference.get("reference_role")

    if role not in REFERENCE_ROLES:
        error(ref_location, f"Invalid reference_role: {role!r}")

    if "printed_page" in reference:
        page = reference["printed_page"]

        valid = (
            (isinstance(page, str) and bool(page.strip()))
            or (is_integer(page) and page > 0)
        )

        if not valid:
            error(
                ref_location,
                "printed_page must be a non-empty string or positive integer.",
            )

    if "pdf_page" in reference:
        page = reference["pdf_page"]

        if not is_integer(page) or page < 1:
            error(ref_location, "pdf_page must be a positive integer.")

    if "notes" in reference and not is_nonempty_string(reference["notes"]):
        error(ref_location, "Reference notes must be a non-empty string.")


def validate_element(path, record, source_ids, seen):
    location = path.name

    if not isinstance(record, dict):
        error(location, "Element record must be a JSON object.")
        return

    missing = REQUIRED_FIELDS - set(record)
    unexpected = set(record) - REQUIRED_FIELDS - OPTIONAL_FIELDS

    for field in sorted(missing):
        error(location, f"Missing required field: {field}")

    for field in sorted(unexpected):
        error(location, f"Unexpected field: {field}")

    atomic_number = record.get("atomic_number")

    if not is_integer(atomic_number) or not 1 <= atomic_number <= 118:
        error(location, "atomic_number must be an integer from 1 to 118.")
        atomic_number = None
    else:
        if atomic_number in seen["numbers"]:
            error(location, f"Duplicate atomic_number: {atomic_number}")
        seen["numbers"].add(atomic_number)

        expected_filename = f"element-{atomic_number:03d}.json"
        if path.name != expected_filename:
            error(location, f"Expected filename: {expected_filename}")

        expected_id = f"element-{atomic_number:03d}"
        if record.get("element_id") != expected_id:
            error(location, f"element_id must be {expected_id!r}.")

    element_id = record.get("element_id")

    if not is_nonempty_string(element_id):
        error(location, "element_id must be a non-empty string.")
    else:
        if element_id in seen["ids"]:
            error(location, f"Duplicate element_id: {element_id}")
        seen["ids"].add(element_id)

    symbol = record.get("symbol")

    if not is_nonempty_string(symbol):
        error(location, "symbol must be a non-empty string.")
    else:
        if symbol in seen["symbols"]:
            error(location, f"Duplicate element symbol: {symbol}")
        seen["symbols"].add(symbol)

    for field in ("name_en", "name_bn"):
        if not is_nonempty_string(record.get(field)):
            error(location, f"{field} must be a non-empty string.")

    group = record.get("group")

    if group is not None and (
        not is_integer(group) or not 1 <= group <= 18
    ):
        error(location, "group must be null or an integer from 1 to 18.")

    period = record.get("period")

    if not is_integer(period) or not 1 <= period <= 7:
        error(location, "period must be an integer from 1 to 7.")

    if record.get("block") not in {"s", "p", "d", "f"}:
        error(location, "block must be s, p, d, or f.")

    if "natural_occurrence_status" in record:
        value = record["natural_occurrence_status"]
        if (
            not isinstance(value, str)
            or value not in NATURAL_OCCURRENCE_STATUSES
        ):
            error(location, "Invalid natural_occurrence_status.")

    if record.get("element_category") not in ELEMENT_CATEGORIES:
        error(location, "Invalid element_category.")

    validate_weight(location, record.get("standard_atomic_weight"))

    if "representative_mass_number" in record:
        mass_number = record["representative_mass_number"]

        if not is_integer(mass_number) or mass_number <= 0:
            error(location, "representative_mass_number must be a positive integer.")

    if "electron_configuration" in record:
        validate_electron_configuration(
            location, record["electron_configuration"]
        )

    if "shell_distribution" in record:
        distribution = record["shell_distribution"]

        if (
            not isinstance(distribution, list)
            or not distribution
            or any(not is_integer(value) or value <= 0 for value in distribution)
        ):
            error(
                location,
                "shell_distribution must be a non-empty array of positive integers.",
            )
        elif atomic_number is not None and sum(distribution) != atomic_number:
            error(
                location,
                "shell_distribution sum must equal atomic_number.",
            )

    references = record.get("source_references")

    if not isinstance(references, list):
        error(location, "source_references must be an array.")
    else:
        for index, reference in enumerate(references):
            validate_reference(location, reference, index, source_ids)

    if record.get("verification_status") not in VERIFICATION_STATUSES:
        error(location, "Invalid verification_status.")

    if record.get("publication_status") not in PUBLICATION_STATUSES:
        error(location, "Invalid publication_status.")

    if "notes" in record:
        notes = record["notes"]

        valid_notes = (
            is_nonempty_string(notes)
            or (
                isinstance(notes, list)
                and all(is_nonempty_string(note) for note in notes)
            )
        )

        if not valid_notes:
            error(location, "notes must be a non-empty string or array of non-empty strings.")


def validate_dataset(elements_dir, source_records_dir, require_complete=False):
    errors.clear()
    warnings.clear()

    source_ids = load_source_ids(source_records_dir)
    element_files = load_json_files(elements_dir, "Element records")

    seen = {
        "numbers": set(),
        "ids": set(),
        "symbols": set(),
    }

    for path, record in element_files:
        validate_element(path, record, source_ids, seen)

    missing_numbers = sorted(set(range(1, 119)) - seen["numbers"])

    if missing_numbers:
        message = (
            f"Missing atomic numbers: "
            f"{', '.join(map(str, missing_numbers))}"
        )

        if require_complete:
            error("Periodic table", message)
        else:
            warning("Periodic table", message)

    return {
        "element_files": len(element_files),
        "unique_elements": len(seen["numbers"]),
        "source_records": len(source_ids),
        "missing_elements": missing_numbers,
        "errors": list(errors),
        "warnings": list(warnings),
    }


def main():
    parser = argparse.ArgumentParser(
        description="Validate ChemLab BD periodic-table element records."
    )

    parser.add_argument(
        "--complete",
        action="store_true",
        help="Require all 118 element records.",
    )

    args = parser.parse_args()

    result = validate_dataset(
        ELEMENTS_DIR,
        SOURCE_RECORDS_DIR,
        require_complete=args.complete,
    )

    print("===== PERIODIC TABLE VALIDATION =====")
    print(f"Element files: {result['element_files']}")
    print(f"Unique atomic numbers: {result['unique_elements']}")
    print(f"Source records: {result['source_records']}")
    print(f"Missing elements: {len(result['missing_elements'])}")

    for message in result["errors"]:
        print(message)

    for message in result["warnings"]:
        print(message)

    if result["errors"]:
        print(f"\nFAILED: {len(result['errors'])} error(s).")
        return 1

    print(
        f"\nPASSED: No errors. "
        f"{len(result['warnings'])} warning(s)."
    )

    return 0


if __name__ == "__main__":
    sys.exit(main())
