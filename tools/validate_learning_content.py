#!/usr/bin/env python3

"""Validate ChemLab BD curriculum-independent learning content."""

import json
import re
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "chemistry-data"

CONCEPT_DIR = BASE / "ssc/concepts"
CHAPTER_DIR = BASE / "ssc/chapters"
TOPIC_DIR = BASE / "ssc/topics"
CONTENT_DIR = BASE / "ssc/learning-content"
SOURCE_DIR = BASE / "sources/records"
CURRICULUM_DIR = BASE / "curricula"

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

REFERENCE_ROLES = {
    "primary_curriculum_source",
    "supporting_source",
    "scientific_clarification",
    "historical_reference",
}

TOPIC_TYPES = {
    "concept",
    "theory",
    "calculation",
    "practical",
    "application",
    "revision",
}

CONTENT_TYPES = {
    "theory",
    "concept_explanation",
    "equation",
    "worked_example",
    "diagram",
    "animation",
}

CONTENT_ORIGINS = {
    "textbook_derived",
    "original_supplementary",
    "adapted_from_source",
}

CONTENT_STATUSES = {
    "not_started",
    "indexed",
    "in_development",
    "content_complete",
    "under_review",
}

ID_PATTERN = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")

errors = []


def error(location, message):
    errors.append(f"{location}: {message}")


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def allowed(value, choices):
    return isinstance(value, str) and value in choices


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


def check_identifier(location, value, seen, label):
    if not nonempty(value):
        error(location, f"{label} must be a non-empty string.")
        return

    if not ID_PATTERN.fullmatch(value):
        error(location, f"Invalid {label} format.")
        return

    if value in seen:
        error(location, f"Duplicate {label}: {value}")
    else:
        seen.add(value)


def load_records(directory, field, label):
    records = {}
    seen = set()

    if not directory.is_dir():
        error(str(directory), f"{label} directory does not exist.")
        return records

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
        check_identifier(path.name, identifier, seen, field)

        if not nonempty(identifier):
            continue

        if path.stem != identifier:
            error(path.name, f"Filename must match {field}.")

        records[identifier] = record

    return records


def check_statuses(location, record):
    verification = record.get("verification_status")
    publication = record.get("publication_status")

    if not allowed(verification, VERIFICATION_STATUSES):
        error(location, f"Invalid verification_status: {verification!r}")

    if not allowed(publication, PUBLICATION_STATUSES):
        error(location, f"Invalid publication_status: {publication!r}")

    if publication == "published" and verification != "verified":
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

        if not isinstance(reference, dict):
            error(ref_location, "Source reference must be an object.")
            continue

        required = {"source_id", "reference_role"}
        optional = {"printed_page", "pdf_page", "notes"}

        if not check_fields(ref_location, reference, required, optional):
            continue

        source_id = reference.get("source_id")
        if not nonempty(source_id) or source_id not in source_ids:
            error(ref_location, f"Unknown or invalid source_id: {source_id!r}")

        if not allowed(reference.get("reference_role"), REFERENCE_ROLES):
            error(
                ref_location,
                f"Invalid reference_role: {reference.get('reference_role')!r}",
            )


def check_list_of_strings(location, value, field, nonempty_list=True):
    if not isinstance(value, list):
        error(location, f"{field} must be a list.")
        return

    if nonempty_list and not value:
        error(location, f"{field} must not be empty.")

    for index, item in enumerate(value):
        if not nonempty(item):
            error(location, f"{field}[{index}] must be a non-empty string.")


def validate_concepts(records, source_ids):
    required = {
        "concept_id", "title_en", "title_bn",
        "description_en", "description_bn", "source_references",
        "verification_status", "publication_status",
    }

    for identifier, record in records.items():
        location = f"Concept {identifier}"

        if not check_fields(location, record, required, set()):
            continue

        for field in (
            "title_en", "title_bn", "description_en", "description_bn"
        ):
            if not nonempty(record.get(field)):
                error(location, f"{field} must be a non-empty string.")

        check_statuses(location, record)
        check_references(
            location,
            record.get("source_references"),
            source_ids,
        )


def validate_chapters(records, curriculum_ids, topic_ids):
    required = {
        "chapter_id", "curriculum_id", "chapter_number",
        "title_en", "title_bn", "textbook_page_start",
        "textbook_page_end", "content_status", "topic_ids",
        "source_references",
    }

    for identifier, record in records.items():
        location = f"Chapter {identifier}"

        if not check_fields(location, record, required, set()):
            continue

        curriculum_id = record.get("curriculum_id")
        if curriculum_id not in curriculum_ids:
            error(location, f"Unknown curriculum_id: {curriculum_id!r}")

        for field in ("title_en", "title_bn"):
            if not nonempty(record.get(field)):
                error(location, f"{field} must be a non-empty string.")

        number = record.get("chapter_number")
        if not isinstance(number, int) or isinstance(number, bool) or number < 1:
            error(location, "chapter_number must be a positive integer.")

        start = record.get("textbook_page_start")
        end = record.get("textbook_page_end")

        if not isinstance(start, int) or isinstance(start, bool) or start < 1:
            error(location, "textbook_page_start must be a positive integer.")

        if not isinstance(end, int) or isinstance(end, bool) or end < 1:
            error(location, "textbook_page_end must be a positive integer.")
        elif isinstance(start, int) and end < start:
            error(location, "textbook_page_end must not precede page start.")

        if not allowed(record.get("content_status"), CONTENT_STATUSES):
            error(location, f"Invalid content_status: {record.get('content_status')!r}")

        references = record.get("topic_ids")
        check_list_of_strings(location, references, "topic_ids", False)

        if isinstance(references, list):
            for topic_id in references:
                if nonempty(topic_id) and topic_id not in topic_ids:
                    error(location, f"Unknown topic_id: {topic_id}")


def validate_topics(records, concept_ids, chapter_ids, content_ids, source_ids):
    required = {
        "topic_id", "concept_id", "chapter_id", "title_en", "title_bn",
        "topic_type", "learning_objectives", "prerequisites",
        "content_status", "learning_content_ids", "source_references",
        "verification_status", "publication_status",
    }

    for identifier, record in records.items():
        location = f"Topic {identifier}"

        if not check_fields(location, record, required, set()):
            continue

        concept_id = record.get("concept_id")
        if concept_id not in concept_ids:
            error(location, f"Unknown concept_id: {concept_id!r}")

        chapter_id = record.get("chapter_id")
        if chapter_id not in chapter_ids:
            error(location, f"Unknown chapter_id: {chapter_id!r}")

        for field in ("title_en", "title_bn"):
            if not nonempty(record.get(field)):
                error(location, f"{field} must be a non-empty string.")

        if not allowed(record.get("topic_type"), TOPIC_TYPES):
            error(location, f"Invalid topic_type: {record.get('topic_type')!r}")

        if not allowed(record.get("content_status"), CONTENT_STATUSES):
            error(location, f"Invalid content_status: {record.get('content_status')!r}")

        check_list_of_strings(
            location, record.get("learning_objectives"), "learning_objectives"
        )
        check_list_of_strings(
            location, record.get("prerequisites"), "prerequisites", False
        )
        check_list_of_strings(
            location, record.get("learning_content_ids"),
            "learning_content_ids", False
        )

        learning_content_ids = record.get("learning_content_ids")
        if isinstance(learning_content_ids, list):
            for content_id in learning_content_ids:
                if nonempty(content_id) and content_id not in content_ids:
                    error(location, f"Unknown learning_content_id: {content_id}")

        check_statuses(location, record)
        check_references(
            location,
            record.get("source_references"),
            source_ids,
        )


def validate_language_content(location, value, language):
    if not isinstance(value, dict):
        error(location, f"content_{language} must be an object.")
        return

    required = {"definition", "explanation", "examples", "summary"}
    missing = required - set(value)

    for field in sorted(missing):
        error(location, f"content_{language} missing field: {field}")

    for field in ("definition", "summary"):
        if field in value and not nonempty(value[field]):
            error(location, f"content_{language}.{field} must be non-empty.")

    if "explanation" in value:
        check_list_of_strings(
            location, value["explanation"], f"content_{language}.explanation"
        )

    if "examples" in value:
        examples = value["examples"]
        if not isinstance(examples, list) or not examples:
            error(location, f"content_{language}.examples must be a non-empty list.")
        else:
            for index, example in enumerate(examples):
                example_location = f"{location} [content_{language}.examples[{index}]]"
                if not isinstance(example, dict):
                    error(example_location, "Example must be an object.")
                    continue
                if not nonempty(example.get("example")):
                    error(example_location, "Example name must be non-empty.")
                if not nonempty(example.get("explanation")):
                    error(example_location, "Example explanation must be non-empty.")


def validate_learning_content(records, source_ids):
    required = {
        "content_id", "content_type", "content_origin",
        "title_en", "title_bn", "content_en", "content_bn",
        "source_references", "verification_status", "publication_status",
    }

    for identifier, record in records.items():
        location = f"Learning Content {identifier}"

        if not check_fields(location, record, required, set()):
            continue

        if not allowed(record.get("content_type"), CONTENT_TYPES):
            error(location, f"Invalid content_type: {record.get('content_type')!r}")

        if not allowed(record.get("content_origin"), CONTENT_ORIGINS):
            error(location, f"Invalid content_origin: {record.get('content_origin')!r}")

        for field in ("title_en", "title_bn"):
            if not nonempty(record.get(field)):
                error(location, f"{field} must be a non-empty string.")

        validate_language_content(location, record.get("content_en"), "en")
        validate_language_content(location, record.get("content_bn"), "bn")

        check_statuses(location, record)
        check_references(
            location,
            record.get("source_references"),
            source_ids,
        )


def load_curriculum_ids():
    identifiers = set()

    if not CURRICULUM_DIR.is_dir():
        error(str(CURRICULUM_DIR), "Curriculum directory does not exist.")
        return identifiers

    for path in sorted(CURRICULUM_DIR.rglob("curriculum.json")):
        try:
            record = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            error(path.name, f"Could not read curriculum JSON: {exc}")
            continue

        if not isinstance(record, dict):
            error(path.name, "Curriculum record must be a JSON object.")
            continue

        identifier = record.get("curriculum_id")
        if not nonempty(identifier):
            error(path.name, "Missing or invalid curriculum_id.")
            continue

        if identifier in identifiers:
            error(path.name, f"Duplicate curriculum_id: {identifier}")

        identifiers.add(identifier)

    return identifiers



def load_chapter_indexes():
    indexes = []

    if not CURRICULUM_DIR.is_dir():
        return indexes

    for path in sorted(CURRICULUM_DIR.rglob("chapter-index.json")):
        try:
            record = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            error(path.name, f"Could not read chapter-index JSON: {exc}")
            continue

        if not isinstance(record, dict):
            error(path.name, "Chapter index must be a JSON object.")
            continue

        indexes.append((path, record))

    return indexes


def validate_chapter_indexes(indexes, curriculum_ids, chapter_records):
    seen_index_ids = set()
    seen_curricula = set()

    for path, record in indexes:
        location = f"Chapter index {path}"

        index_id = record.get("chapter_index_id")
        curriculum_id = record.get("curriculum_id")
        chapters = record.get("chapters")

        if record.get("schema_version") != "1.0":
            error(location, "schema_version must be exactly '1.0'.")

        if not nonempty(index_id):
            error(location, "Missing or invalid chapter_index_id.")
        elif index_id in seen_index_ids:
            error(location, f"Duplicate chapter_index_id: {index_id}")
        else:
            seen_index_ids.add(index_id)

        if curriculum_id not in curriculum_ids:
            error(location, f"Unknown curriculum_id: {curriculum_id!r}")

        if curriculum_id in seen_curricula:
            error(location, f"More than one chapter index for curriculum: {curriculum_id}")
        seen_curricula.add(curriculum_id)

        if not isinstance(chapters, list) or not chapters:
            error(location, "chapters must be a non-empty list.")
            continue

        seen_numbers = set()

        for position, chapter in enumerate(chapters, start=1):
            chapter_location = f"{location}, entry {position}"

            if not isinstance(chapter, dict):
                error(chapter_location, "Chapter entry must be a JSON object.")
                continue

            number = chapter.get("chapter_number")
            if not isinstance(number, int) or isinstance(number, bool) or number < 1:
                error(chapter_location, "chapter_number must be a positive integer.")
            elif number in seen_numbers:
                error(chapter_location, f"Duplicate chapter_number: {number}")
            else:
                seen_numbers.add(number)

            if not nonempty(chapter.get("title_en")):
                error(chapter_location, "title_en must be a non-empty string.")

            if "title_bn" in chapter and not nonempty(chapter.get("title_bn")):
                error(chapter_location, "title_bn must be a non-empty string when provided.")

            start = chapter.get("textbook_page_start")
            if not isinstance(start, int) or isinstance(start, bool) or start < 1:
                error(chapter_location, "textbook_page_start must be a positive integer.")

            end = chapter.get("textbook_page_end")
            if end is not None:
                if not isinstance(end, int) or isinstance(end, bool) or end < 1:
                    error(chapter_location, "textbook_page_end must be a positive integer.")
                elif isinstance(start, int) and not isinstance(start, bool) and end < start:
                    error(chapter_location, "textbook_page_end must not precede page start.")

            chapter_id = chapter.get("chapter_id")
            if chapter_id is not None:
                if not nonempty(chapter_id):
                    error(chapter_location, "chapter_id must be a non-empty string when provided.")
                    continue

                detailed = chapter_records.get(chapter_id)
                if detailed is None:
                    error(chapter_location, f"Unknown chapter_id: {chapter_id}")
                    continue

                if detailed.get("curriculum_id") != curriculum_id:
                    error(chapter_location, f"Chapter {chapter_id} belongs to a different curriculum.")

                if detailed.get("chapter_number") != number:
                    error(chapter_location, f"Chapter {chapter_id} has a different chapter_number.")

def main():
    errors.clear()

    concepts = load_records(CONCEPT_DIR, "concept_id", "Concept")
    chapters = load_records(CHAPTER_DIR, "chapter_id", "Chapter")
    topics = load_records(TOPIC_DIR, "topic_id", "Topic")
    content = load_records(CONTENT_DIR, "content_id", "Learning Content")
    sources = load_records(SOURCE_DIR, "source_id", "Source")
    curriculum_ids = load_curriculum_ids()
    chapter_indexes = load_chapter_indexes()

    validate_concepts(concepts, set(sources))
    validate_chapters(chapters, curriculum_ids, set(topics))
    validate_chapter_indexes(chapter_indexes, curriculum_ids, chapters)
    validate_topics(
        topics, set(concepts), set(chapters), set(content), set(sources)
    )
    validate_learning_content(content, set(sources))

    print("===== LEARNING CONTENT VALIDATION =====")
    print(f"Concept records: {len(concepts)}")
    print(f"Chapter records: {len(chapters)}")
    print(f"Topic records: {len(topics)}")
    print(f"Learning content records: {len(content)}")
    print(f"Source records available: {len(sources)}")
    print(f"Curriculum records available: {len(curriculum_ids)}")
    print(f"Chapter indexes available: {len(chapter_indexes)}")

    if errors:
        print(f"\nFAILED: {len(errors)} error(s)")
        for item in errors:
            print(f"ERROR: {item}")
        return 1

    print("\nPASSED: All learning content records and relationships are valid.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
