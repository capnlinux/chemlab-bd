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
        names = ("concepts", "chapters", "topics", "content", "sources", "curricula")
        self.dirs = {name: self.root / name for name in names}
        for directory in self.dirs.values():
            directory.mkdir()

        self.write("sources", "src-test-source.json", {"source_id": "src-test-source"})
        self.write("curricula", "curriculum.json", {"curriculum_id": "test-curriculum"})
        self.write("concepts", "concept-test-001.json", self.concept())
        self.write("chapters", "chapter-test-001.json", self.chapter())
        self.write("curricula", "chapter-index.json", self.chapter_index())
        self.write("topics", "topic-test-001.json", self.topic())
        self.write("content", "content-test-001.json", self.content())

        names_to_constants = {
            "concepts": "CONCEPT_DIR", "chapters": "CHAPTER_DIR",
            "topics": "TOPIC_DIR", "content": "CONTENT_DIR",
            "sources": "SOURCE_DIR", "curricula": "CURRICULUM_DIR",
        }
        self.patches = [
            patch.object(validator, constant, self.dirs[name])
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


if __name__ == "__main__":
    unittest.main()
