import importlib.util
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
MODULE_PATH = ROOT / "tools" / "validate_learning_content.py"
spec = importlib.util.spec_from_file_location("validate_learning_content", MODULE_PATH)
validator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(validator)


class LearningContentValidatorTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        names = ("concepts", "chapters", "topics", "content", "sources", "curricula", "questions")
        self.dirs = {name: self.root / name for name in names}
        for directory in self.dirs.values():
            directory.mkdir()

        self.write("sources", "src-test-source.json", {"source_id": "src-test-source"})
        self.write("curricula", "curriculum.json", {"curriculum_id": "test-curriculum"})
        self.write("concepts", "concept-test-001.json", self.concept())
        self.write("chapters", "chapter-test-001.json", self.chapter())
        self.write("curricula", "chapter-index.json", self.chapter_index())
        self.write("topics", "topic-test-001.json", self.topic())
        bengali_topic = self.topic()
        bengali_topic["topic_id"] = "topic-test-001-bengali"
        bengali_topic["title_en"] = "What Is Chemistry?"
        bengali_topic["title_bn"] = "রসায়ন কী?"
        self.write("topics", "topic-test-001-bengali.json", bengali_topic)
        self.write("questions", "question-test-001.json", self.question())
        self.write("content", "content-test-001.json", self.content())

        names_to_constants = {
            "concepts": "CONCEPT_DIR", "chapters": "CHAPTER_DIR",
            "topics": "TOPIC_DIR", "content": "CONTENT_DIR",
            "sources": "SOURCE_DIR", "curricula": "CURRICULUM_DIR",
            "questions": "QUESTION_DIR",
        }
        self.patches = [
            patch.object(validator, constant, self.dirs[name], create=(name == "questions"))
            for name, constant in names_to_constants.items()
        ]
        for item in self.patches:
            item.start()

    def tearDown(self):
        for item in reversed(self.patches):
            item.stop()
        self.temp.cleanup()

    def write(self, directory, filename, data):
        path = self.dirs[directory] / filename
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        return path

    def reference(self):
        return {"source_id": "src-test-source", "reference_role": "supporting_source"}

    def concept(self):
        return {
            "concept_id": "concept-test-001", "title_en": "Chemistry",
            "title_bn": "রসায়ন", "description_en": "The scientific study of matter.",
            "description_bn": "পদার্থের বৈজ্ঞানিক অধ্যয়ন।",
            "source_references": [self.reference()],
            "verification_status": "source_identified", "publication_status": "draft",
        }

    def chapter(self):
        return {
            "chapter_id": "chapter-test-001", "curriculum_id": "test-curriculum",
            "chapter_number": 1, "title_en": "Concepts of Chemistry",
            "title_bn": "রসায়নের ধারণা", "textbook_page_start": 1,
            "textbook_page_end": 16, "content_status": "indexed",
            "topic_ids": ["topic-test-001"], "source_references": [self.reference()],
        }

    def chapter_index(self):
        return {
            "schema_version": "1.0",
            "chapter_index_id": "chapter-index-test-curriculum",
            "curriculum_id": "test-curriculum",
            "chapters": [
                {
                    "chapter_number": 1,
                    "title_en": "Concepts of Chemistry",
                    "title_bn": "রসায়নের ধারণা",
                    "textbook_page_start": 1,
                    "textbook_page_end": 16,
                    "chapter_id": "chapter-test-001",
                }
            ],
        }

    def topic(self):
        return {
            "topic_id": "topic-test-001", "concept_id": "concept-test-001",
            "chapter_id": "chapter-test-001", "title_en": "What Is Chemistry?",
            "title_bn": "রসায়ন কী?", "topic_type": "concept",
            "learning_objectives": ["Define chemistry."], "prerequisites": [],
            "content_status": "in_development",
            "learning_content_ids": ["content-test-001"],
            "source_references": [self.reference()],
            "verification_status": "source_identified", "publication_status": "draft",
        }

    def language_content(self, language):
        if language == "en":
            return {
                "definition": "Chemistry is the scientific study of matter.",
                "explanation": ["Chemistry studies matter and its changes."],
                "examples": [{"example": "Water", "explanation": "Water is a substance."}],
                "summary": "Chemistry explains matter and its changes.",
            }
        return {
            "definition": "রসায়ন হলো পদার্থের বৈজ্ঞানিক অধ্যয়ন।",
            "explanation": ["রসায়নে পদার্থ ও তার পরিবর্তন অধ্যয়ন করা হয়।"],
            "examples": [{"example": "পানি", "explanation": "পানি একটি পদার্থ।"}],
            "summary": "রসায়ন পদার্থ ও তার পরিবর্তন ব্যাখ্যা করে।",
        }

    def content(self):
        return {
            "content_id": "content-test-001", "content_type": "theory",
            "content_origin": "original_supplementary",
            "title_en": "Understanding Chemistry", "title_bn": "রসায়নকে বোঝা",
            "content_en": self.language_content("en"),
            "content_bn": self.language_content("bn"),
            "source_references": [self.reference()],
            "verification_status": "source_identified", "publication_status": "draft",
        }

    def question(self):
        bilingual = lambda en, bn: {"en": en, "bn": bn}

        return {
            "question_id": "question-test-001",
            "topic_ids": ["topic-test-001", "topic-test-001-bengali"],
            "question_type": "MCQ",
            "question_text": bilingual(
                "Which substance is water?",
                "কোন পদার্থটি পানি?"
            ),
            "options": [
                {
                    "option_id": "option-a",
                    "text": bilingual("Oxygen", "অক্সিজেন"),
                    "explanation": bilingual("Not water.", "এটি পানি নয়।")
                },
                {
                    "option_id": "option-b",
                    "text": bilingual("H2O", "H2O"),
                    "explanation": bilingual(
                        "Water has the formula H2O.",
                        "পানির রাসায়নিক সংকেত H2O।"
                    )
                },
                {
                    "option_id": "option-c",
                    "text": bilingual("Carbon dioxide", "কার্বন ডাই-অক্সাইড"),
                    "explanation": bilingual("Not water.", "এটি পানি নয়।")
                },
                {
                    "option_id": "option-d",
                    "text": bilingual("Nitrogen", "নাইট্রোজেন"),
                    "explanation": bilingual("Not water.", "এটি পানি নয়।")
                }
            ],
            "correct_answer": "option-b",
            "explanation": bilingual(
                "Water consists of hydrogen and oxygen.",
                "পানি হাইড্রোজেন ও অক্সিজেন দিয়ে গঠিত।"
            ),
            "difficulty": "easy",
            "question_origin": "original_practice",
            "source_references": [self.reference()],
            "verification_status": "source_identified",
            "publication_status": "draft"
        }

    def test_valid_question_record(self):
        result, output = self.validate()
        self.assertEqual(result, 0, output)

    def test_question_rejects_unknown_topic_reference(self):
        record = self.question()
        record["topic_ids"] = ["topic-missing", "topic-test-001-bengali"]
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Unknown topic_id", output)

    def test_question_rejects_incomplete_bilingual_question_text(self):
        record = self.question()
        record["question_text"] = {"en": "Which substance is water?"}
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("question_text.bn", output)

    def test_question_rejects_unknown_correct_option(self):
        record = self.question()
        record["correct_answer"] = "option-missing"
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("correct_answer", output)

    def test_mcq_requires_exactly_four_options(self):
        record = self.question()
        record["options"] = record["options"][:3]
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("exactly four options", output)

    def test_mcq_rejects_duplicate_option_ids(self):
        record = self.question()
        record["options"][1]["option_id"] = "option-a"
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Duplicate option_id", output)

    def test_non_mcq_requires_bilingual_model_answer(self):
        record = self.question()
        record["question_type"] = "short_answer"
        record.pop("options")
        record.pop("correct_answer")
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("require model_answer", output)

    def test_question_rejects_nonpositive_suggested_marks(self):
        record = self.question()
        record["suggested_marks"] = 0
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("suggested_marks must be a positive number", output)

    def test_past_board_question_requires_exam_reference(self):
        record = self.question()
        record["question_origin"] = "past_board_exam"
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("require exam_reference", output)

    def test_question_topics_must_share_concept(self):
        record = self.question()
        bengali_topic = self.topic()
        bengali_topic["topic_id"] = "topic-test-001-bengali"
        bengali_topic["concept_id"] = "concept-other-001"
        self.write("topics", "topic-test-001-bengali.json", bengali_topic)
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("sharing the same concept_id", output)

    def test_question_rejects_more_than_two_topic_ids(self):
        record = self.question()
        extra_topic = self.topic()
        extra_topic["topic_id"] = "topic-test-003"
        self.write("topics", "topic-test-003.json", extra_topic)
        record["topic_ids"].append("topic-test-003")
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("exactly two language-specific", output)

    def test_exam_question_number_rejects_negative_integer(self):
        record = self.question()
        record["question_origin"] = "past_board_exam"
        record["exam_reference"] = {
            "examination_year": 2024,
            "education_board": "Dhaka",
            "paper": "Chemistry",
            "question_number": -1,
        }
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("positive integer", output)

    def test_exam_question_number_rejects_boolean(self):
        record = self.question()
        record["question_origin"] = "past_board_exam"
        record["exam_reference"] = {
            "examination_year": 2024,
            "education_board": "Dhaka",
            "paper": "Chemistry",
            "question_number": True,
        }
        self.write("questions", "question-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("positive integer", output)

    def validate(self):
        output = StringIO()
        with redirect_stdout(output):
            result = validator.main()
        return result, output.getvalue()

    def test_valid_linked_records(self):
        result, output = self.validate()
        self.assertEqual(result, 0)
        self.assertIn("PASSED", output)

    def test_unknown_concept_reference(self):
        record = self.topic()
        record["concept_id"] = "concept-missing"
        self.write("topics", "topic-test-001.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Unknown concept_id", output)

    def test_unknown_chapter_reference(self):
        record = self.topic()
        record["chapter_id"] = "chapter-missing"
        self.write("topics", "topic-test-001.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Unknown chapter_id", output)

    def test_unknown_learning_content_reference(self):
        record = self.topic()
        record["learning_content_ids"] = ["content-missing"]
        self.write("topics", "topic-test-001.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Unknown learning_content_id", output)

    def test_unknown_source_reference(self):
        record = self.concept()
        record["source_references"][0]["source_id"] = "src-missing"
        self.write("concepts", "concept-test-001.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Unknown or invalid source_id", output)

    def test_unknown_curriculum_reference(self):
        record = self.chapter()
        record["curriculum_id"] = "curriculum-missing"
        self.write("chapters", "chapter-test-001.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Unknown curriculum_id", output)

    def test_invalid_publication_status(self):
        record = self.concept()
        record["publication_status"] = "approved"
        self.write("concepts", "concept-test-001.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Invalid publication_status", output)

    def test_published_content_must_be_verified(self):
        record = self.content()
        record["publication_status"] = "published"
        self.write("content", "content-test-001.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("must have verification_status", output)

    def test_malformed_learning_content_json(self):
        (self.dirs["content"] / "content-test-001.json").write_text("{bad", encoding="utf-8")
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Could not read JSON", output)

    def test_learning_content_root_must_be_object(self):
        self.write("content", "content-test-001.json", ["not", "an", "object"])
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("record must be a JSON object", output)

    def test_malformed_learning_content_ids_do_not_crash(self):
        record = self.topic()
        record["learning_content_ids"] = 123
        self.write("topics", "topic-test-001.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("learning_content_ids must be a list", output)

    def test_invalid_bilingual_content_structure(self):
        record = self.content()
        record["content_bn"]["definition"] = ""
        self.write("content", "content-test-001.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("content_bn.definition must be non-empty", output)

    def test_chapter_page_range_must_be_valid(self):
        record = self.chapter()
        record["textbook_page_end"] = 0
        self.write("chapters", "chapter-test-001.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("textbook_page_end must be a positive integer", output)


    def test_chapter_index_rejects_duplicate_numbers(self):
        record = self.chapter_index()
        record["chapters"].append(dict(record["chapters"][0]))
        self.write("curricula", "chapter-index.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Duplicate chapter_number", output)

    def test_chapter_index_rejects_invalid_page_range(self):
        record = self.chapter_index()
        record["chapters"][0]["textbook_page_end"] = 0
        self.write("curricula", "chapter-index.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("textbook_page_end must be a positive integer", output)

    def test_chapter_index_rejects_unknown_curriculum(self):
        record = self.chapter_index()
        record["curriculum_id"] = "curriculum-missing"
        self.write("curricula", "chapter-index.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Unknown curriculum_id", output)

    def test_chapter_index_rejects_unknown_detailed_chapter(self):
        record = self.chapter_index()
        record["chapters"][0]["chapter_id"] = "chapter-missing"
        self.write("curricula", "chapter-index.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Unknown chapter_id", output)

    def test_chapter_index_rejects_mismatched_chapter_number(self):
        record = self.chapter_index()
        record["chapters"][0]["chapter_number"] = 2
        self.write("curricula", "chapter-index.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("different chapter_number", output)

    def test_chapter_index_requires_supported_schema_version(self):
        record = self.chapter_index()
        record["schema_version"] = "2.0"
        self.write("curricula", "chapter-index.json", record)
        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("schema_version must be exactly '1.0'", output)


    def test_topic_accepts_optional_relationship_arrays(self):
        record = self.topic()
        record.update({
            "experiment_ids": [],
            "question_ids": ["question-test-001"],
            "assessment_ids": [],
            "knowledge_connection_ids": [],
        })
        self.write("topics", "topic-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 0, output)

    def test_topic_rejects_non_list_relationship_field(self):
        record = self.topic()
        record["question_ids"] = "question-test-001"
        self.write("topics", "topic-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("question_ids must be a list", output)

    def test_topic_rejects_invalid_relationship_ids(self):
        record = self.topic()
        record["experiment_ids"] = ["experiment-test-001", ""]
        self.write("topics", "topic-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("experiment_ids[1] must be a non-empty string", output)


    def test_topic_rejects_duplicate_relationship_ids(self):
        record = self.topic()
        record["question_ids"] = [
            "question-test-001",
            "question-test-001",
        ]
        self.write("topics", "topic-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("question_ids must not contain duplicate IDs", output)


    def test_topic_accepts_valid_parent_topic_id(self):
        parent = self.topic()
        parent["topic_id"] = "topic-parent-test-001"
        child = self.topic()
        child["parent_topic_id"] = "topic-parent-test-001"
        self.write("topics", "topic-parent-test-001.json", parent)
        self.write("topics", "topic-test-001.json", child)

        result, output = self.validate()
        self.assertEqual(result, 0, output)

    def test_topic_rejects_missing_parent_topic_id(self):
        record = self.topic()
        record["parent_topic_id"] = "topic-missing-parent-001"
        self.write("topics", "topic-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Unknown parent_topic_id", output)

    def test_topic_rejects_cross_chapter_parent(self):
        parent = self.topic()
        parent["topic_id"] = "topic-parent-test-001"
        parent["chapter_id"] = "chapter-other-001"
        child = self.topic()
        child["parent_topic_id"] = "topic-parent-test-001"
        self.write("topics", "topic-parent-test-001.json", parent)
        self.write("topics", "topic-test-001.json", child)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("Parent topic must belong to the same chapter", output)

    def test_topic_rejects_itself_as_parent(self):
        record = self.topic()
        record["parent_topic_id"] = "topic-test-001"
        self.write("topics", "topic-test-001.json", record)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("cannot be its own parent", output)

    def test_topic_rejects_parent_cycle(self):
        english = self.topic()
        bengali = self.topic()
        english["parent_topic_id"] = "topic-test-001-bengali"
        bengali["topic_id"] = "topic-test-001-bengali"
        bengali["parent_topic_id"] = "topic-test-001"
        self.write("topics", "topic-test-001.json", english)
        self.write("topics", "topic-test-001-bengali.json", bengali)

        result, output = self.validate()
        self.assertEqual(result, 1)
        self.assertIn("must not contain cycles", output)


if __name__ == "__main__":
    unittest.main()
