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
QUESTION_DIR = BASE / "ssc/questions"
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

QUESTION_TYPES = {
    "MCQ",
    "short_answer",
    "descriptive",
    "creative",
    "numerical",
    "equation_balancing",
}

QUESTION_ORIGINS = {
    "textbook",
    "past_board_exam",
    "original_practice",
    "supplementary",
}

DIFFICULTIES = {
    "foundation",
    "easy",
    "medium",
    "challenging",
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
    optional = {
        "experiment_ids",
        "question_ids",
        "assessment_ids",
        "knowledge_connection_ids",
        "parent_topic_id",
    }

    for identifier, record in records.items():
        location = f"Topic {identifier}"

        if not check_fields(location, record, required, optional):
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

        for field in sorted(optional - {"parent_topic_id"}):
            if field not in record:
                continue

            references = record[field]
            check_list_of_strings(location, references, field, False)

            if isinstance(references, list):
                valid_ids = [item for item in references if nonempty(item)]
                if len(valid_ids) != len(set(valid_ids)):
                    error(location, f"{field} must not contain duplicate IDs.")

        check_statuses(location, record)
        check_references(
            location,
            record.get("source_references"),
            source_ids,
        )

    # Validate optional parent-child topic relationships.
    for identifier, record in records.items():
        if "parent_topic_id" not in record:
            continue

        parent_id = record.get("parent_topic_id")
        location = f"Topic {identifier}"

        if not nonempty(parent_id):
            error(location, "parent_topic_id must be a non-empty string.")
        elif parent_id == identifier:
            error(location, "A topic cannot be its own parent.")
        elif parent_id not in records:
            error(location, f"Unknown parent_topic_id: {parent_id!r}")
        elif records[parent_id].get("chapter_id") != record.get("chapter_id"):
            error(location, "Parent topic must belong to the same chapter.")

    # Detect cycles in the parent-topic graph.
    reported_cycles = set()
    for start_id in records:
        path = []
        positions = {}
        current_id = start_id

        while current_id in records:
            if current_id in positions:
                cycle = frozenset(path[positions[current_id]:])
                if cycle not in reported_cycles:
                    error(
                        f"Topic {start_id}",
                        "Topic parent relationships must not contain cycles.",
                    )
                    reported_cycles.add(cycle)
                break

            positions[current_id] = len(path)
            path.append(current_id)

            parent_id = records[current_id].get("parent_topic_id")
            if not nonempty(parent_id):
                break
            current_id = parent_id


def validate_bilingual_text(location, value, field):
    field_location = f"{location}.{field}"

    if not isinstance(value, dict):
        error(field_location, "must be a bilingual object.")
        return

    for language in ("en", "bn"):
        if language not in value:
            error(field_location, f"Missing required field: {field}.{language}")
        elif not nonempty(value[language]):
            error(field_location, f"{field}.{language} must be non-empty.")

    unexpected = set(value) - {"en", "bn"}
    for key in sorted(unexpected):
        error(field_location, f"Unexpected language field: {key}")


def validate_questions(records, topic_records, source_ids):
    required = {
        "question_id",
        "topic_ids",
        "question_type",
        "question_text",
        "explanation",
        "difficulty",
        "question_origin",
        "source_references",
        "verification_status",
        "publication_status",
    }
    optional = {
        "options",
        "correct_answer",
        "model_answer",
        "suggested_marks",
        "exam_reference",
        "scenario",
        "subquestions",
        "related_topic_ids",
    }

    for identifier, record in records.items():
        location = f"Question {identifier}"

        if not check_fields(location, record, required, optional):
            continue

        topic_ids = record.get("topic_ids")
        check_list_of_strings(location, topic_ids, "topic_ids")

        linked_topics = []
        if isinstance(topic_ids, list):
            if len(topic_ids) != 2:
                error(
                    location,
                    "topic_ids must reference exactly two language-specific "
                    "Topic records: English and Bengali.",
                )

            if len(topic_ids) != len(set(
                item for item in topic_ids if nonempty(item)
            )):
                error(location, "topic_ids must not contain duplicate IDs.")

            for topic_id in topic_ids:
                if not nonempty(topic_id):
                    continue

                topic = topic_records.get(topic_id)
                if topic is None:
                    error(location, f"Unknown topic_id: {topic_id}")
                else:
                    linked_topics.append(topic)

        if len(linked_topics) == len(topic_ids) if isinstance(topic_ids, list) else False:
            concept_ids = {
                topic.get("concept_id") for topic in linked_topics
            }
            if len(concept_ids) != 1:
                error(
                    location,
                    "All topic_ids must reference language-specific Topics "
                    "sharing the same concept_id.",
                )

        related_topic_ids = record.get("related_topic_ids", [])
        if not isinstance(related_topic_ids, list):
            error(location, "related_topic_ids must be a list.")
        else:
            if len(related_topic_ids) != len(set(
                item for item in related_topic_ids if nonempty(item)
            )):
                error(location, "related_topic_ids must not contain duplicates.")

            primary_ids = set(topic_ids) if isinstance(topic_ids, list) else set()
            for related_id in related_topic_ids:
                if not nonempty(related_id):
                    error(location, "related_topic_ids must contain non-empty strings.")
                elif related_id in primary_ids:
                    error(location, f"Related topic {related_id} is already a primary topic.")
                elif related_id not in topic_records:
                    error(location, f"Unknown related_topic_id: {related_id}")

        question_type = record.get("question_type")
        if not allowed(question_type, QUESTION_TYPES):
            error(location, f"Invalid question_type: {question_type!r}")

        validate_bilingual_text(
            location, record.get("question_text"), "question_text"
        )
        validate_bilingual_text(
            location, record.get("explanation"), "explanation"
        )

        if question_type == "creative":
            validate_bilingual_text(
                location, record.get("scenario"), "scenario"
            )

            subquestions = record.get("subquestions")
            if not isinstance(subquestions, list):
                error(location, "Creative subquestions must be a list.")
            else:
                if len(subquestions) != 4:
                    error(location, "Creative questions must contain exactly four subquestions.")

                expected_labels = ["a", "b", "c", "d"]
                for index, subquestion in enumerate(subquestions):
                    sub_location = f"{location} subquestions[{index}]"

                    if not isinstance(subquestion, dict):
                        error(sub_location, "Subquestion must be an object.")
                        continue

                    if not check_fields(
                        sub_location,
                        subquestion,
                        {"label", "question_text", "model_answer", "suggested_marks"},
                        set(),
                    ):
                        continue

                    if subquestion.get("label") != expected_labels[index]:
                        error(
                            sub_location,
                            f"Subquestion label must be {expected_labels[index]!r}.",
                        )

                    validate_bilingual_text(
                        sub_location,
                        subquestion.get("question_text"),
                        "question_text",
                    )
                    validate_bilingual_text(
                        sub_location,
                        subquestion.get("model_answer"),
                        "model_answer",
                    )

                    marks = subquestion.get("suggested_marks")
                    if (
                        isinstance(marks, bool)
                        or not isinstance(marks, (int, float))
                        or marks <= 0
                    ):
                        error(sub_location, "suggested_marks must be a positive number.")

            if "options" in record or "correct_answer" in record:
                error(location, "Creative questions must not contain MCQ options or correct_answer.")

            if "model_answer" in record:
                validate_bilingual_text(
                    location, record["model_answer"], "model_answer"
                )

        elif "scenario" in record or "subquestions" in record:
            error(location, "scenario and subquestions are only valid for creative questions.")

        if question_type == "MCQ":
            options = record.get("options")
            if not isinstance(options, list):
                error(location, "MCQ options must be a list.")
            else:
                if len(options) != 4:
                    error(location, "MCQ options must contain exactly four options.")

                option_ids = set()
                for index, option in enumerate(options):
                    option_location = f"{location} options[{index}]"

                    if not isinstance(option, dict):
                        error(option_location, "Option must be an object.")
                        continue

                    if not check_fields(
                        option_location,
                        option,
                        {"option_id", "text", "explanation"},
                        set(),
                    ):
                        continue

                    option_id = option.get("option_id")
                    if not nonempty(option_id):
                        error(option_location, "option_id must be non-empty.")
                    elif option_id in option_ids:
                        error(option_location, f"Duplicate option_id: {option_id}")
                    else:
                        option_ids.add(option_id)

                    validate_bilingual_text(
                        option_location, option.get("text"), "text"
                    )
                    validate_bilingual_text(
                        option_location, option.get("explanation"), "explanation"
                    )

                correct_answer = record.get("correct_answer")
                if not nonempty(correct_answer) or correct_answer not in option_ids:
                    error(
                        location,
                        "correct_answer must identify one of the option_ids.",
                    )

            if "model_answer" in record:
                validate_bilingual_text(
                    location, record["model_answer"], "model_answer"
                )

        elif question_type in QUESTION_TYPES:
            if "model_answer" not in record:
                error(location, "Non-MCQ questions require model_answer.")
            else:
                validate_bilingual_text(
                    location, record.get("model_answer"), "model_answer"
                )

            if "correct_answer" in record and not nonempty(
                record.get("correct_answer")
            ):
                error(location, "correct_answer must be non-empty when provided.")

        if "suggested_marks" in record:
            marks = record["suggested_marks"]
            if (
                isinstance(marks, bool)
                or not isinstance(marks, (int, float))
                or marks <= 0
            ):
                error(location, "suggested_marks must be a positive number.")

        if not allowed(record.get("difficulty"), DIFFICULTIES):
            error(location, f"Invalid difficulty: {record.get('difficulty')!r}")

        origin = record.get("question_origin")
        if not allowed(origin, QUESTION_ORIGINS):
            error(location, f"Invalid question_origin: {origin!r}")

        exam_reference = record.get("exam_reference")
        if origin == "past_board_exam" and exam_reference is None:
            error(location, "past_board_exam questions require exam_reference.")
        elif exam_reference is not None:
            if not isinstance(exam_reference, dict):
                error(location, "exam_reference must be an object.")
            else:
                exam_required = {
                    "examination_year",
                    "education_board",
                    "paper",
                }
                exam_optional = {"question_number"}

                if check_fields(
                    f"{location} exam_reference",
                    exam_reference,
                    exam_required,
                    exam_optional,
                ):
                    year = exam_reference.get("examination_year")
                    if (
                        isinstance(year, bool)
                        or not isinstance(year, int)
                        or year <= 0
                    ):
                        error(
                            location,
                            "exam_reference.examination_year must be a positive integer.",
                        )

                    for field in ("education_board", "paper"):
                        if not nonempty(exam_reference.get(field)):
                            error(
                                location,
                                f"exam_reference.{field} must be non-empty.",
                            )

                    if "question_number" in exam_reference:
                        question_number = exam_reference["question_number"]

                        valid_question_number = (
                            nonempty(question_number)
                            or (
                                isinstance(question_number, int)
                                and not isinstance(question_number, bool)
                                and question_number > 0
                            )
                        )

                        if not valid_question_number:
                            error(
                                location,
                                "exam_reference.question_number must be a "
                                "non-empty string or positive integer.",
                            )

        check_references(
            location,
            record.get("source_references"),
            source_ids,
        )
        check_statuses(location, record)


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



def validate_practice(location, value, language):
    practice_location = f"{location} [content_{language}.practice]"

    if not isinstance(value, dict):
        error(practice_location, "practice must be an object.")
        return

    if set(value) != {"mcqs", "short_answer"}:
        error(
            practice_location,
            "practice must contain exactly mcqs and short_answer.",
        )
        return

    mcqs = value["mcqs"]
    if not isinstance(mcqs, list):
        error(practice_location, "mcqs must be a list.")
    else:
        for index, question in enumerate(mcqs):
            item_location = f"{practice_location}.mcqs[{index}]"

            if not isinstance(question, dict):
                error(item_location, "MCQ must be an object.")
                continue

            required = {
                "id", "question", "options",
                "correct_option", "explanation",
            }
            if set(question) != required:
                error(item_location, "MCQ has missing or unexpected fields.")
                continue

            for field in ("id", "question", "explanation"):
                if not nonempty(question[field]):
                    error(item_location, f"{field} must be non-empty.")

            options = question["options"]
            if (
                not isinstance(options, list)
                or len(options) != 4
                or any(not nonempty(option) for option in options)
            ):
                error(item_location, "options must contain exactly four non-empty strings.")

            answer = question["correct_option"]
            if (
                not isinstance(answer, int)
                or isinstance(answer, bool)
                or answer not in range(4)
            ):
                error(item_location, "correct_option must be an integer from 0 to 3.")

    short_answers = value["short_answer"]
    if not isinstance(short_answers, list):
        error(practice_location, "short_answer must be a list.")
    else:
        for index, question in enumerate(short_answers):
            item_location = f"{practice_location}.short_answer[{index}]"

            if not isinstance(question, dict):
                error(item_location, "Short-answer question must be an object.")
                continue

            if set(question) != {"id", "question", "model_answer"}:
                error(item_location, "Short-answer question has missing or unexpected fields.")
                continue

            for field in ("id", "question", "model_answer"):
                if not nonempty(question[field]):
                    error(item_location, f"{field} must be non-empty.")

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

        for language in ("en", "bn"):
            language_content = record.get(f"content_{language}")
            if isinstance(language_content, dict) and "practice" in language_content:
                validate_practice(
                    location,
                    language_content["practice"],
                    language,
                )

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
    questions = load_records(QUESTION_DIR, "question_id", "Question")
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
    validate_questions(questions, topics, set(sources))

    print("===== LEARNING CONTENT VALIDATION =====")
    print(f"Concept records: {len(concepts)}")
    print(f"Chapter records: {len(chapters)}")
    print(f"Topic records: {len(topics)}")
    print(f"Learning content records: {len(content)}")
    print(f"Question records: {len(questions)}")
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
