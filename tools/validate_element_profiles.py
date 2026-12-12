#!/usr/bin/env python3

"""Validate ChemLab BD extended element profiles."""

import json
import re
import sys

from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]

PROFILE_DIR = ROOT / "chemistry-data/periodic-table/profiles"
ELEMENT_DIR = ROOT / "chemistry-data/periodic-table/elements"
SOURCE_DIR = ROOT / "chemistry-data/sources/records"
PROPERTY_CATALOGUE_PATH = (
    ROOT / "chemistry-data/architecture/element-property-catalogue.json"
)

PROFILE_REQUIRED = {
    "profile_id",
    "element_id",
    "verification_status",
    "publication_status",
}

PROFILE_OPTIONAL = {
    "discovery_history",
    "name_origin",
    "physical_properties",
    "chemical_properties",
    "applications",
    "biological_relevance",
    "environmental_relevance",
    "interesting_facts",
    "learning_explanations",
    "notes",
}

CLAIM_REQUIRED = {
    "claim_id",
    "content_en",
    "curriculum_alignment",
    "source_references",
    "verification_status",
    "publication_status",
}

CLAIM_OPTIONAL = {
    "title_en",
    "content_bn",
    "title_bn",
    "notes",
}

PROPERTY_REQUIRED = {
    "property_id",
    "catalogue_property_id",
    "property_name",
    "value",
    "value_type",
    "source_references",
    "verification_status",
    "publication_status",
}

PROPERTY_OPTIONAL = {
    "unit",
    "conditions",
    "notes",
}

APPLICATION_REQUIRED = {
    "application_id",
    "application_category",
    "material_scope",
    "claim",
}

APPLICATION_OPTIONAL = {
    "examples",
    "limitations",
    "notes",
}

EXPLANATION_REQUIRED = {
    "explanation_id",
    "learning_level",
    "content_bn",
    "curriculum_alignment",
    "source_references",
    "verification_status",
    "publication_status",
}

EXPLANATION_OPTIONAL = {
    "title_bn",
    "content_en",
    "key_concepts",
    "notes",
}

REFERENCE_REQUIRED = {
    "source_id",
    "reference_role",
}

REFERENCE_OPTIONAL = {
    "printed_page",
    "pdf_page",
    "notes",
}

VERIFICATION_STATUSES = {
    "not_reviewed",
    "source_identified",
    "image_verification_pending",
    "scientific_review_pending",
    "clarification_required",
    "verified",
}

PUBLICATION_STATUSES = {
    "draft",
    "in_development",
    "ready_for_review",
    "published",
    "withdrawn",
}

CURRICULUM_ALIGNMENTS = {
    "nctb_curriculum",
    "supplementary",
    "both",
    "not_applicable",
}

REFERENCE_ROLES = {
    "primary_curriculum_source",
    "supporting_source",
    "scientific_clarification",
    "historical_reference",
}

PROPERTY_VALUE_TYPES = {
    "quantitative",
    "qualitative",
    "estimated",
    "range",
}

APPLICATION_CATEGORIES = {
    "everyday",
    "industrial",
    "medical",
    "scientific",
    "technological",
    "agricultural",
    "historical",
    "emerging",
}

MATERIAL_SCOPES = {
    "elemental_form",
    "compound",
    "alloy_or_mixture",
    "multiple_forms",
}

LEARNING_LEVELS = {
    "general",
    "ssc",
    "hsc",
}

ELEMENT_ID_PATTERN = re.compile(r"element-\d{3}")
SOURCE_ID_PATTERN = re.compile(r"src-[a-z0-9]+(?:-[a-z0-9]+)*")

errors = []


def error(location, message):
    errors.append(f"{location}: {message}")


def is_nonempty_string(value):
    return isinstance(value, str) and bool(value.strip())


def is_integer(value):
    return isinstance(value, int) and not isinstance(value, bool)


def is_allowed(value, allowed):
    """Safely check a string against an allowed vocabulary."""
    return isinstance(value, str) and value in allowed


def check_fields(location, record, required, optional):
    if not isinstance(record, dict):
        error(location, "Record must be a JSON object.")
        return False

    missing = required - set(record)
    unexpected = set(record) - required - optional

    for field in sorted(missing):
        error(location, f"Missing required field: {field}")

    for field in sorted(unexpected):
        error(location, f"Unexpected field: {field}")

    return not missing


def check_statuses(location, record):
    verification = record.get("verification_status")
    publication = record.get("publication_status")

    if not is_allowed(verification, VERIFICATION_STATUSES):
        error(location, f"Invalid verification_status: {verification!r}")

    if not is_allowed(publication, PUBLICATION_STATUSES):
        error(location, f"Invalid publication_status: {publication!r}")

    if (
        publication == "published"
        and verification != "verified"
    ):
        error(
            location,
            "Published content must have verification_status 'verified'.",
        )


def check_references(location, references, source_ids):
    if not isinstance(references, list) or not references:
        error(location, "source_references must be a non-empty list.")
        return

    for index, reference in enumerate(references):
        ref_location = f"{location} [source_references[{index}]]"

        if not check_fields(
            ref_location,
            reference,
            REFERENCE_REQUIRED,
            REFERENCE_OPTIONAL,
        ):
            continue

        source_id = reference.get("source_id")

        if not is_nonempty_string(source_id):
            error(ref_location, "source_id must be a non-empty string.")
        elif not SOURCE_ID_PATTERN.fullmatch(source_id):
            error(ref_location, "Invalid source_id format.")
        elif source_id not in source_ids:
            error(ref_location, f"Unknown source_id: {source_id}")

        role = reference.get("reference_role")

        if not is_allowed(role, REFERENCE_ROLES):
            error(ref_location, f"Invalid reference_role: {role!r}")

        if "printed_page" in reference:
            page = reference["printed_page"]

            if not (
                (is_nonempty_string(page))
                or (is_integer(page) and page > 0)
            ):
                error(
                    ref_location,
                    "printed_page must be a non-empty string "
                    "or positive integer.",
                )

        if "pdf_page" in reference:
            page = reference["pdf_page"]

            if not is_integer(page) or page < 1:
                error(ref_location, "pdf_page must be a positive integer.")

        if "notes" in reference:
            if not is_nonempty_string(reference["notes"]):
                error(ref_location, "Reference notes must be non-empty.")


def check_unique_id(location, value, seen, label):
    if not is_nonempty_string(value):
        error(location, f"{label} must be a non-empty string.")
        return

    if value in seen:
        error(location, f"Duplicate {label}: {value}")
    else:
        seen.add(value)


def validate_claim(location, record, source_ids, claim_ids):
    if not check_fields(
        location,
        record,
        CLAIM_REQUIRED,
        CLAIM_OPTIONAL,
    ):
        if not isinstance(record, dict):
            return

    claim_id = record.get("claim_id")
    check_unique_id(location, claim_id, claim_ids, "claim_id")

    if not is_nonempty_string(record.get("content_en")):
        error(location, "content_en must be a non-empty string.")

    for field in ("title_en", "content_bn", "title_bn", "notes"):
        if field in record and not is_nonempty_string(record[field]):
            error(location, f"{field} must be a non-empty string.")

    alignment = record.get("curriculum_alignment")

    if not is_allowed(alignment, CURRICULUM_ALIGNMENTS):
        error(location, f"Invalid curriculum_alignment: {alignment!r}")

    check_statuses(location, record)

    check_references(
        location,
        record.get("source_references"),
        source_ids,
    )


def load_property_catalogue(path):
    try:
        catalogue = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        error(str(path), f"Could not read property catalogue: {exc}")
        return {}

    if not isinstance(catalogue, dict):
        error(str(path), "Property catalogue must be a JSON object.")
        return {}

    if not is_nonempty_string(catalogue.get("catalogue_id")):
        error(str(path), "Invalid or missing catalogue_id.")

    properties = catalogue.get("properties")

    if not isinstance(properties, list):
        error(str(path), "Catalogue properties must be a list.")
        return {}

    definitions = {}

    required_fields = {
        "property_id",
        "property_name",
        "value_type",
        "canonical_unit",
        "conditions_required",
        "condition_guidance",
    }

    for index, item in enumerate(properties):
        location = f"{path.name} [properties[{index}]]"

        if not isinstance(item, dict):
            error(location, "Catalogue property must be a JSON object.")
            continue

        missing = required_fields - set(item)
        for field in sorted(missing):
            error(location, f"Missing required field: {field}")

        property_id = item.get("property_id")

        if not is_nonempty_string(property_id):
            error(location, "Invalid or missing property_id.")
            continue

        if property_id in definitions:
            error(location, f"Duplicate catalogue property_id: {property_id}")
            continue

        if not is_nonempty_string(item.get("property_name")):
            error(location, "Invalid or missing property_name.")

        if not is_allowed(item.get("value_type"), PROPERTY_VALUE_TYPES):
            error(location, f"Invalid catalogue value_type: {item.get('value_type')!r}")

        canonical_unit = item.get("canonical_unit")
        if canonical_unit is not None and not is_nonempty_string(canonical_unit):
            error(location, "canonical_unit must be null or a non-empty string.")

        if not isinstance(item.get("conditions_required"), bool):
            error(location, "conditions_required must be a boolean.")

        if not is_nonempty_string(item.get("condition_guidance")):
            error(location, "condition_guidance must be a non-empty string.")

        definitions[property_id] = item

    return definitions


def validate_property(
    location,
    record,
    source_ids,
    property_ids,
    catalogue_properties,
):
    if not check_fields(
        location,
        record,
        PROPERTY_REQUIRED,
        PROPERTY_OPTIONAL,
    ):
        if not isinstance(record, dict):
            return

    property_id = record.get("property_id")
    check_unique_id(
        location,
        property_id,
        property_ids,
        "property_id",
    )

    for field in ("property_name", "value"):
        if not is_nonempty_string(record.get(field)):
            error(location, f"{field} must be a non-empty string.")

    catalogue_id = record.get("catalogue_property_id")

    if not is_nonempty_string(catalogue_id):
        error(location, "catalogue_property_id must be a non-empty string.")
        catalogue_definition = None
    else:
        catalogue_definition = catalogue_properties.get(catalogue_id)
        if catalogue_definition is None:
            error(location, f"Unknown catalogue_property_id: {catalogue_id}")

    value_type = record.get("value_type")

    if not is_allowed(value_type, PROPERTY_VALUE_TYPES):
        error(location, f"Invalid value_type: {value_type!r}")

    if catalogue_definition is not None:
        if record.get("property_name") != catalogue_definition.get("property_name"):
            error(location, "property_name does not match its catalogue definition.")

        if value_type != catalogue_definition.get("value_type"):
            error(location, "value_type does not match its catalogue definition.")

        if (
            catalogue_definition.get("conditions_required") is True
            and not is_nonempty_string(record.get("conditions"))
        ):
            error(location, "Catalogue requires non-empty measurement conditions.")

    unit = record.get("unit")

    if catalogue_definition is not None:
        canonical_unit = catalogue_definition.get("canonical_unit")

        if canonical_unit is not None:
            if not is_nonempty_string(unit):
                error(
                    location,
                    f"{value_type} physical property must include a unit.",
                )
            elif unit != canonical_unit:
                error(
                    location,
                    "unit does not match the catalogue canonical_unit.",
                )
        elif "unit" in record:
            error(
                location,
                "This catalogue property must not specify a unit; "
                "describe its measurement scale or method in conditions.",
            )

    elif is_allowed(value_type, {"quantitative", "estimated", "range"}):
        if not is_nonempty_string(unit):
            error(
                location,
                f"{value_type} physical property must include a unit.",
            )

    if value_type == "qualitative" and "unit" in record:
        error(location, "Qualitative properties must not have a unit.")

    for field in ("conditions", "notes"):
        if field in record and not is_nonempty_string(record[field]):
            error(location, f"{field} must be a non-empty string.")

    check_statuses(location, record)

    check_references(
        location,
        record.get("source_references"),
        source_ids,
    )


def validate_application(
    location,
    record,
    source_ids,
    application_ids,
    claim_ids,
):
    if not check_fields(
        location,
        record,
        APPLICATION_REQUIRED,
        APPLICATION_OPTIONAL,
    ):
        if not isinstance(record, dict):
            return

    application_id = record.get("application_id")
    check_unique_id(
        location,
        application_id,
        application_ids,
        "application_id",
    )

    category = record.get("application_category")

    if not is_allowed(category, APPLICATION_CATEGORIES):
        error(location, f"Invalid application_category: {category!r}")

    scope = record.get("material_scope")

    if not is_allowed(scope, MATERIAL_SCOPES):
        error(location, f"Invalid material_scope: {scope!r}")

    validate_claim(
        f"{location} [claim]",
        record.get("claim"),
        source_ids,
        claim_ids,
    )

    for field in ("examples", "limitations"):
        if field in record:
            values = record[field]

            if not isinstance(values, list):
                error(location, f"{field} must be a list.")
            else:
                for index, value in enumerate(values):
                    if not is_nonempty_string(value):
                        error(
                            location,
                            f"{field}[{index}] must be a non-empty string.",
                        )

    if "notes" in record:
        if not is_nonempty_string(record["notes"]):
            error(location, "notes must be a non-empty string.")


def validate_explanation(location, record, source_ids, explanation_ids):
    if not check_fields(
        location,
        record,
        EXPLANATION_REQUIRED,
        EXPLANATION_OPTIONAL,
    ):
        if not isinstance(record, dict):
            return

    explanation_id = record.get("explanation_id")
    check_unique_id(
        location,
        explanation_id,
        explanation_ids,
        "explanation_id",
    )

    for field in ("content_bn", "title_bn"):
        if field == "content_bn" or field in record:
            if not is_nonempty_string(record.get(field)):
                error(location, f"{field} must be a non-empty string.")

    if "content_en" in record:
        if not is_nonempty_string(record["content_en"]):
            error(location, "content_en must be a non-empty string.")

    if "notes" in record and not is_nonempty_string(record["notes"]):
        error(location, "notes must be a non-empty string.")

    level = record.get("learning_level")

    if not is_allowed(level, LEARNING_LEVELS):
        error(location, f"Invalid learning_level: {level!r}")

    alignment = record.get("curriculum_alignment")

    if not is_allowed(alignment, CURRICULUM_ALIGNMENTS):
        error(location, f"Invalid curriculum_alignment: {alignment!r}")

    if "key_concepts" in record:
        concepts = record["key_concepts"]

        if not isinstance(concepts, list):
            error(location, "key_concepts must be a list.")
        else:
            for index, concept in enumerate(concepts):
                if not is_nonempty_string(concept):
                    error(
                        location,
                        f"key_concepts[{index}] must be a non-empty string.",
                    )

    check_statuses(location, record)

    check_references(
        location,
        record.get("source_references"),
        source_ids,
    )


def validate_claim_section(
    profile_id,
    section,
    record,
    source_ids,
    claim_ids,
):
    location = f"{profile_id} [{section}]"

    if not isinstance(record, list):
        error(location, "Section must be a list.")
        return

    for index, claim in enumerate(record):
        validate_claim(
            f"{location}[{index}]",
            claim,
            source_ids,
            claim_ids,
        )


def validate_profile(
    path, record, element_ids, source_ids, seen_elements,
    catalogue_properties,
):
    location = path.name

    if not check_fields(
        location,
        record,
        PROFILE_REQUIRED,
        PROFILE_OPTIONAL,
    ):
        if not isinstance(record, dict):
            return

    profile_id = record.get("profile_id")
    element_id = record.get("element_id")

    if not is_nonempty_string(profile_id):
        error(location, "profile_id must be a non-empty string.")
    elif path.stem != profile_id:
        error(location, "Filename must match profile_id.")

    if not is_nonempty_string(element_id):
        error(location, "element_id must be a non-empty string.")
    elif not ELEMENT_ID_PATTERN.fullmatch(element_id):
        error(location, "Invalid element_id format.")
    elif element_id not in element_ids:
        error(location, f"Unknown element_id: {element_id}")
    else:
        if profile_id != f"{element_id}-profile":
            error(location, "profile_id must correspond to element_id.")

        if element_id in seen_elements:
            error(location, f"Multiple profiles found for {element_id}.")
        else:
            seen_elements.add(element_id)

    check_statuses(location, record)

    claim_ids = set()
    property_ids = set()
    application_ids = set()
    explanation_ids = set()

    claim_sections = (
        "discovery_history",
        "name_origin",
        "chemical_properties",
        "biological_relevance",
        "environmental_relevance",
        "interesting_facts",
    )

    for section in claim_sections:
        if section in record:
            validate_claim_section(
                profile_id or location,
                section,
                record[section],
                source_ids,
                claim_ids,
            )

    if "physical_properties" in record:
        properties = record["physical_properties"]

        if not isinstance(properties, list):
            error(location, "physical_properties must be a list.")
        else:
            for index, prop in enumerate(properties):
                validate_property(
                    f"{location} [physical_properties[{index}]]",
                    prop,
                    source_ids,
                    property_ids,
                    catalogue_properties,
                )

    if "applications" in record:
        applications = record["applications"]

        if not isinstance(applications, list):
            error(location, "applications must be a list.")
        else:
            for index, application in enumerate(applications):
                validate_application(
                    f"{location} [applications[{index}]]",
                    application,
                    source_ids,
                    application_ids,
                    claim_ids,
                )

    if "learning_explanations" in record:
        explanations = record["learning_explanations"]

        if not isinstance(explanations, list):
            error(location, "learning_explanations must be a list.")
        else:
            for index, explanation in enumerate(explanations):
                validate_explanation(
                    f"{location} [learning_explanations[{index}]]",
                    explanation,
                    source_ids,
                    explanation_ids,
                )

    if "notes" in record:
        notes = record["notes"]

        if isinstance(notes, str):
            if not notes.strip():
                error(location, "notes must not be empty.")
        elif isinstance(notes, list):
            for index, note in enumerate(notes):
                if not is_nonempty_string(note):
                    error(
                        location,
                        f"notes[{index}] must be a non-empty string.",
                    )
        else:
            error(location, "notes must be a string or list of strings.")


def load_ids(directory, field, pattern, label):
    identifiers = set()

    if not directory.is_dir():
        error(str(directory), f"{label} directory does not exist.")
        return identifiers

    for path in sorted(directory.glob("*.json")):
        try:
            record = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            error(path.name, f"Could not read JSON: {exc}")
            continue

        if not isinstance(record, dict):
            error(path.name, f"{label} record must be a JSON object.")
            continue

        identifier = record.get(field)

        if not is_nonempty_string(identifier):
            error(path.name, f"Missing or invalid {field}.")
            continue

        if not pattern.fullmatch(identifier):
            error(path.name, f"Invalid {field} format.")
            continue

        if path.stem != identifier:
            error(path.name, f"Filename must match {field}.")

        if identifier in identifiers:
            error(path.name, f"Duplicate {field}: {identifier}")

        identifiers.add(identifier)

    return identifiers


def main():
    errors.clear()

    element_ids = load_ids(
        ELEMENT_DIR,
        "element_id",
        ELEMENT_ID_PATTERN,
        "Element",
    )

    source_ids = load_ids(
        SOURCE_DIR,
        "source_id",
        SOURCE_ID_PATTERN,
        "Source",
    )

    catalogue_properties = load_property_catalogue(
        PROPERTY_CATALOGUE_PATH
    )

    if not PROFILE_DIR.is_dir():
        error(str(PROFILE_DIR), "Profile directory does not exist.")
        print("ELEMENT PROFILE VALIDATION: FAILED")
        for item in errors:
            print(f"ERROR: {item}")
        return 1

    profile_files = sorted(PROFILE_DIR.glob("*.json"))
    seen_elements = set()
    valid_json_count = 0

    for path in profile_files:
        try:
            record = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            error(path.name, f"Could not read JSON: {exc}")
            continue

        valid_json_count += 1

        validate_profile(
            path,
            record,
            element_ids,
            source_ids,
            seen_elements,
            catalogue_properties,
        )

    print("===== ELEMENT PROFILE VALIDATION =====")
    print(f"Element records available: {len(element_ids)}")
    print(f"Source records available: {len(source_ids)}")
    print(f"Profile files found: {len(profile_files)}")
    print(f"Profiles with readable JSON: {valid_json_count}")
    print(f"Elements with profiles: {len(seen_elements)}")

    if errors:
        print(f"\nFAILED: {len(errors)} error(s)")
        for item in errors:
            print(f"ERROR: {item}")
        return 1

    print("\nPASSED: All element profiles are structurally valid.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
