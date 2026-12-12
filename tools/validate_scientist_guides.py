#!/usr/bin/env python3
"""Validate bilingual Scientist Guide records and their registry relationships."""

import json
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "chemistry-data"
GUIDE_DIR = BASE / "scientist-guides" / "scientists"
CONCEPT_DIR = BASE / "ssc" / "concepts"
SOURCE_DIR = BASE / "sources" / "records"

VERIFICATION_STATUSES = {
    "not_reviewed", "source_identified", "image_verification_pending",
    "scientific_review_pending", "clarification_required", "verified",
}
PUBLICATION_STATUSES = {
    "draft", "in_development", "ready_for_review", "published", "withdrawn",
}
REFERENCE_ROLES = {
    "primary_curriculum_source", "supporting_source",
    "scientific_clarification", "historical_reference",
}
DATE_PRECISIONS = {
    "exact", "year", "approximate_year", "date_range", "unknown",
}
BIOGRAPHY_SECTIONS = {
    "early_life", "education_and_career", "historical_context",
    "scientific_work", "later_life_and_legacy",
}
TOP_REQUIRED = {
    "scientist_id", "record_type", "name_en", "name_bn",
    "introduction_en", "introduction_bn", "biography", "contributions",
    "chemistry_significance", "teaching_specialties", "concept_ids",
    "interesting_facts", "historical_accuracy_notes", "source_references",
    "verification_status", "publication_status",
}
TOP_OPTIONAL = {
    "birth", "death", "portrait", "alternative_names",
    "additional_notes_en", "additional_notes_bn",
}
DATE_REQUIRED = {
    "year", "date", "precision", "is_approximate",
    "range_start_year", "range_end_year", "notes_en", "notes_bn",
}
DATE_OPTIONAL = {"place_en", "place_bn"}
ID_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")

errors = []


def error(location, message):
    errors.append(f"{location}: {message}")


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def check_fields(location, record, required, optional):
    if not isinstance(record, dict):
        error(location, "Must be a JSON object.")
        return False
    for field in sorted(required - set(record)):
        error(location, f"Missing required field: {field}")
    for field in sorted(set(record) - required - optional):
        error(location, f"Unexpected field: {field}")
    return required <= set(record)


def check_bilingual(location, value, fields=("en", "bn")):
    if not check_fields(location, value, set(fields), set()):
        return
    for field in fields:
        if not nonempty(value.get(field)):
            error(location, f"{field} must be a non-empty string.")


def check_biography_section(location, value):
    if not check_fields(location, value, {"en", "bn"}, set()):
        return

    en = value.get("en")
    bn = value.get("bn")

    if not isinstance(en, str) or not isinstance(bn, str):
        error(location, "Biography en and bn values must both be strings.")
        return

    if bool(en.strip()) != bool(bn.strip()):
        error(location, "Biography en and bn must either both contain text or both be empty.")


def check_id(location, value, label):
    if not nonempty(value) or not ID_RE.fullmatch(value):
        error(location, f"{label} must be a lowercase hyphenated identifier.")


def valid_year(value):
    return (
        isinstance(value, int) and not isinstance(value, bool)
        and 1 <= value <= 9999
    )


def validate_date(location, value):
    if not check_fields(location, value, DATE_REQUIRED, DATE_OPTIONAL):
        return

    precision = value.get("precision")
    year = value.get("year")
    date_value = value.get("date")
    approximate = value.get("is_approximate")
    start = value.get("range_start_year")
    end = value.get("range_end_year")

    if not isinstance(precision, str) or precision not in DATE_PRECISIONS:
        error(location, f"Invalid date precision: {precision!r}")
        return

    if not isinstance(approximate, bool):
        error(location, "is_approximate must be a boolean.")
    elif precision in {"exact", "year", "date_range", "unknown"} and approximate:
        error(location, f"is_approximate must be false for {precision} precision.")
    elif precision == "approximate_year" and not approximate:
        error(location, "approximate_year precision requires is_approximate=true.")

    for field in ("notes_en", "notes_bn"):
        if not isinstance(value.get(field), str):
            error(location, f"{field} must be a string.")

    for field in ("place_en", "place_bn"):
        if field in value and not isinstance(value[field], str):
            error(location, f"{field} must be a string when provided.")

    if precision in {"year", "approximate_year"}:
        if not valid_year(year):
            error(location, f"{precision} precision requires a valid integer year.")
        if date_value is not None or start is not None or end is not None:
            error(location, f"{precision} precision requires date and range fields to be null.")

    elif precision == "exact":
        if not valid_year(year):
            error(location, "exact precision requires a valid integer year.")
        if not isinstance(date_value, str):
            error(location, "exact precision requires an ISO date.")
        else:
            try:
                parsed = date.fromisoformat(date_value)
                if parsed.isoformat() != date_value:
                    raise ValueError
                if valid_year(year) and parsed.year != year:
                    error(location, "Date year must match year.")
            except ValueError:
                error(location, "date must be a valid ISO YYYY-MM-DD date.")
        if start is not None or end is not None:
            error(location, "exact precision requires range fields to be null.")

    elif precision == "date_range":
        if year is not None or date_value is not None:
            error(location, "date_range precision requires year and date to be null.")
        if not valid_year(start) or not valid_year(end):
            error(location, "date_range requires valid range_start_year and range_end_year.")
        elif start > end:
            error(location, "range_start_year must not exceed range_end_year.")

    elif precision == "unknown":
        if any(item is not None for item in (year, date_value, start, end)):
            error(location, "unknown precision requires year, date and range fields to be null.")


def validate_reference(location, reference, source_ids):
    required = {"source_id", "reference_role"}
    optional = {"printed_page", "pdf_page", "notes"}
    if not check_fields(location, reference, required, optional):
        return

    source_id = reference.get("source_id")
    if not nonempty(source_id) or source_id not in source_ids:
        error(location, f"Unknown or invalid source_id: {source_id!r}")

    if not isinstance(reference.get("reference_role"), str) or reference.get("reference_role") not in REFERENCE_ROLES:
        error(location, f"Invalid reference_role: {reference.get('reference_role')!r}")

    if "notes" in reference and not nonempty(reference["notes"]):
        error(location, "notes must be a non-empty string when provided.")

    if "printed_page" in reference:
        page = reference["printed_page"]
        if not (
            (isinstance(page, str) and bool(page.strip()))
            or (isinstance(page, int) and not isinstance(page, bool) and page > 0)
        ):
            error(location, "printed_page must be a non-empty string or positive integer.")

    if "pdf_page" in reference:
        page = reference["pdf_page"]
        if isinstance(page, bool) or not isinstance(page, int) or page < 1:
            error(location, "pdf_page must be a positive integer.")


def validate_scientist_record(path, record, concept_ids, source_ids, seen_ids):
    location = str(path)
    if not check_fields(location, record, TOP_REQUIRED, TOP_OPTIONAL):
        return

    scientist_id = record.get("scientist_id")
    check_id(location, scientist_id, "scientist_id")

    if isinstance(scientist_id, str):
        if scientist_id in seen_ids:
            error(location, f"Duplicate scientist_id: {scientist_id}")
        seen_ids.add(scientist_id)
        if Path(path).stem != scientist_id:
            error(location, "Filename must match scientist_id.")

    if record.get("record_type") != "scientist_guide":
        error(location, "record_type must be 'scientist_guide'.")

    for field in (
        "name_en", "name_bn", "introduction_en", "introduction_bn",
    ):
        if not nonempty(record.get(field)):
            error(location, f"{field} must be a non-empty string.")

    biography = record.get("biography")
    if check_fields(location + " biography", biography, BIOGRAPHY_SECTIONS, set()):
        for section in BIOGRAPHY_SECTIONS:
            check_biography_section(
                f"{location} biography.{section}",
                biography[section],
            )

    contributions = record.get("contributions")
    if not isinstance(contributions, list) or not contributions:
        error(location, "contributions must be a non-empty list.")
    else:
        contribution_ids = set()
        required = {
            "contribution_id", "title_en", "title_bn",
            "description_en", "description_bn", "date",
        }
        for index, contribution in enumerate(contributions):
            item_location = f"{location} contributions[{index}]"
            if not check_fields(item_location, contribution, required, set()):
                continue
            cid = contribution.get("contribution_id")
            check_id(item_location, cid, "contribution_id")
            if isinstance(cid, str):
                if cid in contribution_ids:
                    error(item_location, f"Duplicate contribution_id: {cid}")
                contribution_ids.add(cid)
            for field in ("title_en", "title_bn", "description_en", "description_bn"):
                if not nonempty(contribution.get(field)):
                    error(item_location, f"{field} must be a non-empty string.")
            validate_date(item_location + " date", contribution.get("date"))

    check_bilingual(location + " chemistry_significance", record.get("chemistry_significance"))
    check_bilingual(location + " historical_accuracy_notes", record.get("historical_accuracy_notes"))

    specialties = record.get("teaching_specialties")
    if not isinstance(specialties, list) or not specialties:
        error(location, "teaching_specialties must be a non-empty list.")
    else:
        specialty_ids = set()
        for index, specialty in enumerate(specialties):
            item_location = f"{location} teaching_specialties[{index}]"
            required = {
                "specialty_id", "role", "title_en", "title_bn",
                "description_en", "description_bn", "concept_ids",
            }
            if not check_fields(item_location, specialty, required, set()):
                continue
            sid = specialty.get("specialty_id")
            check_id(item_location, sid, "specialty_id")
            if isinstance(sid, str):
                if sid in specialty_ids:
                    error(item_location, f"Duplicate specialty_id: {sid}")
                specialty_ids.add(sid)
            if not isinstance(specialty.get("role"), str) or specialty.get("role") not in {"primary", "related"}:
                error(item_location, "role must be 'primary' or 'related'.")
            for field in ("title_en", "title_bn", "description_en", "description_bn"):
                if not nonempty(specialty.get(field)):
                    error(item_location, f"{field} must be a non-empty string.")
            validate_concept_list(
                item_location, specialty.get("concept_ids"), concept_ids,
                allow_empty=False,
            )

    validate_concept_list(location, record.get("concept_ids"), concept_ids, allow_empty=True)

    facts = record.get("interesting_facts")
    if not isinstance(facts, list) or not facts:
        error(location, "interesting_facts must be a non-empty list.")
    else:
        fact_ids = set()
        for index, fact in enumerate(facts):
            item_location = f"{location} interesting_facts[{index}]"
            required = {"fact_id", "fact_en", "fact_bn"}
            if not check_fields(item_location, fact, required, set()):
                continue
            fid = fact.get("fact_id")
            check_id(item_location, fid, "fact_id")
            if isinstance(fid, str):
                if fid in fact_ids:
                    error(item_location, f"Duplicate fact_id: {fid}")
                fact_ids.add(fid)
            for field in ("fact_en", "fact_bn"):
                if not nonempty(fact.get(field)):
                    error(item_location, f"{field} must be a non-empty string.")

    references = record.get("source_references")
    if not isinstance(references, list) or not references:
        error(location, "source_references must be a non-empty list.")
    else:
        for index, reference in enumerate(references):
            validate_reference(
                f"{location} source_references[{index}]",
                reference,
                source_ids,
            )

    for field in ("birth", "death"):
        if field in record:
            validate_date(f"{location} {field}", record[field])

    if "portrait" in record:
        portrait = record["portrait"]
        required = {"asset_id", "asset_type", "path", "alt_en", "alt_bn", "attribution"}
        if check_fields(location + " portrait", portrait, required, set()):
            if not nonempty(portrait.get("asset_id")):
                error(location, "portrait.asset_id must be a non-empty string.")
            if not isinstance(portrait.get("asset_type"), str) or portrait.get("asset_type") not in {"illustration", "historical_photograph"}:
                error(location, "portrait.asset_type must be illustration or historical_photograph.")
            if portrait.get("path") is not None and not nonempty(portrait["path"]):
                error(location, "portrait.path must be a non-empty string or null.")
            for field in ("alt_en", "alt_bn"):
                if not nonempty(portrait.get(field)):
                    error(location, f"portrait.{field} must be a non-empty string.")
            if portrait.get("attribution") is not None and not nonempty(portrait["attribution"]):
                error(location, "portrait.attribution must be a non-empty string or null.")

    for field in ("alternative_names",):
        if field in record:
            names = record[field]
            if not isinstance(names, list):
                error(location, f"{field} must be a list.")
            else:
                for index, item in enumerate(names):
                    check_bilingual(f"{location} {field}[{index}]", item)

    for field in ("additional_notes_en", "additional_notes_bn"):
        if field in record and not isinstance(record[field], str):
            error(location, f"{field} must be a string when provided.")

    verification = record.get("verification_status")
    publication = record.get("publication_status")
    if not isinstance(verification, str) or verification not in VERIFICATION_STATUSES:
        error(location, f"Invalid verification_status: {verification!r}")
    if not isinstance(publication, str) or publication not in PUBLICATION_STATUSES:
        error(location, f"Invalid publication_status: {publication!r}")
    if publication == "published":
        if verification != "verified":
            error(location, "Published records must have verification_status 'verified'.")
        if not record.get("concept_ids"):
            error(location, "Published records must have concept associations.")


def validate_concept_list(location, value, known_ids, allow_empty):
    if not isinstance(value, list):
        error(location, "concept_ids must be a list.")
        return
    if not allow_empty and not value:
        error(location, "concept_ids must not be empty here.")
    seen = set()
    for index, concept_id in enumerate(value):
        item_location = f"{location} concept_ids[{index}]"
        if not nonempty(concept_id):
            error(item_location, "Concept ID must be a non-empty string.")
            continue
        if concept_id in seen:
            error(item_location, f"Duplicate concept_id: {concept_id}")
        seen.add(concept_id)
        if concept_id not in known_ids:
            error(item_location, f"Unknown concept_id: {concept_id}")


def load_registry_ids(directory, field, label):
    identifiers = set()
    if not directory.is_dir():
        error(str(directory), f"{label} directory does not exist.")
        return identifiers

    for path in sorted(directory.glob("*.json")):
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, UnicodeError, json.JSONDecodeError) as exc:
            error(str(path), f"Cannot read {label} JSON: {exc}")
            continue
        if not isinstance(data, dict):
            error(str(path), f"{label} record must be an object.")
            continue
        identifier = data.get(field)
        if nonempty(identifier):
            identifiers.add(identifier)
    return identifiers


def main():
    errors.clear()
    concepts = load_registry_ids(CONCEPT_DIR, "concept_id", "Concept")
    sources = load_registry_ids(SOURCE_DIR, "source_id", "Source")

    if not GUIDE_DIR.is_dir():
        error(str(GUIDE_DIR), "Scientist directory does not exist.")
        files = []
    else:
        files = sorted(GUIDE_DIR.glob("*.json"))

    seen_ids = set()
    valid_json_count = 0
    for path in files:
        try:
            record = json.loads(path.read_text(encoding="utf-8"))
            valid_json_count += 1
        except (OSError, UnicodeError, json.JSONDecodeError) as exc:
            error(str(path), f"Cannot read valid JSON: {exc}")
            continue
        validate_scientist_record(path, record, concepts, sources, seen_ids)

    print("===== SCIENTIST GUIDE VALIDATION =====")
    print(f"Scientist records: {len(files)}")
    print(f"Valid JSON records: {valid_json_count}")
    print(f"Canonical concepts available: {len(concepts)}")
    print(f"Source records available: {len(sources)}")

    if errors:
        print(f"\nFAILED: {len(errors)} error(s)")
        for item in errors:
            print(f"ERROR: {item}")
        return 1

    print("\nPASSED: All Scientist Guide records and relationships are valid.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
