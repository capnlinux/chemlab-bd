#!/usr/bin/env python3

import json
import re
import sys

from datetime import date
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
DATA_DIR = ROOT / "chemistry-data"
RECORDS_DIR = DATA_DIR / "sources" / "records"

SOURCE_REQUIRED = {
    "source_id",
    "source_title",
    "source_reference_type",
}

SOURCE_OPTIONAL = {
    "curriculum_id",
    "edition",
    "author",
    "publisher",
    "publication_year",
    "url",
    "access_date",
    "notes",
}

SOURCE_ALLOWED = SOURCE_REQUIRED | SOURCE_OPTIONAL

REFERENCE_REQUIRED = {
    "source_id",
    "reference_role",
}

REFERENCE_OPTIONAL = {
    "printed_page",
    "pdf_page",
    "notes",
}

REFERENCE_ALLOWED = REFERENCE_REQUIRED | REFERENCE_OPTIONAL

SOURCE_TYPES = {
    "official_curriculum",
    "textbook",
    "board_exam",
    "scientific_reference",
    "research_paper",
    "other",
}

REFERENCE_ROLES = {
    "primary_curriculum_source",
    "supporting_source",
    "scientific_clarification",
    "historical_reference",
}

SOURCE_ID_PATTERN = re.compile(
    r"^src-[a-z0-9]+(?:-[a-z0-9]+)*$"
)

errors = []
warnings = []
source_ids = set()
source_references = []


def error(location, message):
    errors.append(f"ERROR: {location}: {message}")


def warning(location, message):
    warnings.append(f"WARNING: {location}: {message}")


def is_nonempty_string(value):
    return isinstance(value, str) and bool(value.strip())


def display_path(path):
    path = Path(path)

    try:
        return str(path.relative_to(ROOT))
    except ValueError:
        return str(path)


def validate_source_record(path, record):
    location = display_path(path)

    if not isinstance(record, dict):
        error(location, "Source record must be a JSON object.")
        return

    missing = SOURCE_REQUIRED - record.keys()
    unexpected = record.keys() - SOURCE_ALLOWED

    for field in sorted(missing):
        error(location, f"Missing required field: {field}")

    for field in sorted(unexpected):
        error(location, f"Unexpected field: {field}")

    source_id = record.get("source_id")

    if not is_nonempty_string(source_id):
        error(location, "source_id must be a non-empty string.")
    else:
        if not SOURCE_ID_PATTERN.fullmatch(source_id):
            error(location, "source_id must follow the src-lowercase-hyphenated format.")

        if path.stem != source_id:
            error(location, "Filename must match the source_id.")

        if source_id in source_ids:
            error(location, f"Duplicate source_id: {source_id}")
        else:
            source_ids.add(source_id)

    if not is_nonempty_string(record.get("source_title")):
        error(location, "source_title must be a non-empty string.")

    source_type = record.get("source_reference_type")

    if not isinstance(source_type, str) or source_type not in SOURCE_TYPES:
        error(
            location,
            f"Invalid source_reference_type: {source_type!r}"
        )

    string_fields = {
        "curriculum_id",
        "edition",
        "author",
        "publisher",
        "notes",
    }

    for field in string_fields:
        if field in record and not is_nonempty_string(record[field]):
            error(location, f"{field} must be a non-empty string when provided.")

    if "publication_year" in record:
        year = record["publication_year"]

        if (
            isinstance(year, bool)
            or not isinstance(year, int)
            or not 1000 <= year <= 9999
        ):
            error(location, "publication_year must be a four-digit integer.")

    if "access_date" in record:
        access_date = record["access_date"]

        try:
            if not isinstance(access_date, str):
                raise ValueError

            parsed_date = date.fromisoformat(access_date)

            if parsed_date.isoformat() != access_date:
                raise ValueError

        except ValueError:
            error(location, "access_date must use YYYY-MM-DD format.")

    if "url" in record:
        url = record["url"]

        if not is_nonempty_string(url):
            error(location, "url must be a non-empty string.")
        else:
            try:
                parsed_url = urlsplit(url)

                if (
                    parsed_url.scheme not in {"http", "https"}
                    or not parsed_url.netloc
                ):
                    error(location, "url must be a valid HTTP or HTTPS address.")

            except ValueError:
                error(location, "url is malformed.")


def validate_reference(location, reference, index):
    reference_location = f"{display_path(location)} [source_references[{index}]]"

    if not isinstance(reference, dict):
        error(reference_location, "Reference must be a JSON object.")
        return

    missing = REFERENCE_REQUIRED - reference.keys()
    unexpected = reference.keys() - REFERENCE_ALLOWED

    for field in sorted(missing):
        error(reference_location, f"Missing required field: {field}")

    for field in sorted(unexpected):
        error(reference_location, f"Unexpected field: {field}")

    source_id = reference.get("source_id")

    if not is_nonempty_string(source_id):
        error(reference_location, "source_id must be a non-empty string.")
    elif not SOURCE_ID_PATTERN.fullmatch(source_id):
        error(reference_location, "Invalid source_id format.")
    else:
        source_references.append((reference_location, source_id))

    role = reference.get("reference_role")

    if not isinstance(role, str) or role not in REFERENCE_ROLES:
        error(reference_location, f"Invalid reference_role: {role!r}")

    if "printed_page" in reference:
        page = reference["printed_page"]

        if not (
            (isinstance(page, str) and bool(page.strip()))
            or (isinstance(page, int) and not isinstance(page, bool) and page > 0)
        ):
            error(reference_location, "printed_page must be a non-empty string or positive integer.")

    if "pdf_page" in reference:
        page = reference["pdf_page"]

        if (
            isinstance(page, bool)
            or not isinstance(page, int)
            or page < 1
        ):
            error(reference_location, "pdf_page must be a positive integer.")

    if "notes" in reference and not is_nonempty_string(reference["notes"]):
        error(reference_location, "Reference notes must be a non-empty string.")


def load_json_files(json_files):
    parsed_files = {}

    for path in json_files:
        location = display_path(path)

        try:
            with path.open("r", encoding="utf-8") as file:
                parsed_files[path] = json.load(file)

        except (OSError, UnicodeError, json.JSONDecodeError) as exc:
            error(location, f"Cannot read valid JSON: {exc}")

    return parsed_files


def main():
    if not RECORDS_DIR.is_dir():
        error(
            "source registry",
            f"Source record directory does not exist: {RECORDS_DIR}"
        )
        return 1

    json_files = sorted(DATA_DIR.rglob("*.json"))

    print("===== JSON SYNTAX CHECK =====")

    parsed_files = load_json_files(json_files)

    print(f"Scanned {len(json_files)} JSON file(s).")

    print("\n===== SOURCE RECORD CHECK =====")

    record_files = sorted(RECORDS_DIR.glob("*.json"))

    if not record_files:
        warning(
            "source registry",
            "No source records exist yet. The registry is currently empty."
        )

    for path in record_files:
        if path in parsed_files:
            validate_source_record(path, parsed_files[path])

    print(f"Checked {len(record_files)} source record file(s).")

    print("\n===== SOURCE REFERENCE CHECK =====")

    for path, data in parsed_files.items():
        if not isinstance(data, dict):
            continue

        if "source_references" not in data:
            continue

        location = display_path(path)
        references = data["source_references"]

        if not isinstance(references, list):
            error(location, "source_references must be an array.")
            continue

        for index, reference in enumerate(references):
            validate_reference(location, reference, index)

    for location, source_id in source_references:
        if source_id not in source_ids:
            error(
                location,
                f"Referenced source does not exist: {source_id}"
            )

    print(f"Checked {len(source_references)} source reference(s).")

    print("\n===== VALIDATION RESULTS =====")

    for message in warnings:
        print(message)

    for message in errors:
        print(message)

    if errors:
        print(f"\nFAILED: {len(errors)} error(s), {len(warnings)} warning(s).")
        return 1

    print(f"\nPASSED: No errors. {len(warnings)} warning(s).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
