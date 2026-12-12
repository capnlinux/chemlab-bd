import importlib.util
import json
import tempfile
import unittest

from contextlib import redirect_stdout
from io import StringIO

from pathlib import Path
from unittest.mock import patch


PROJECT_ROOT = Path(__file__).resolve().parents[1]
VALIDATOR_PATH = PROJECT_ROOT / "tools" / "validate_source_registry.py"

SPEC = importlib.util.spec_from_file_location(
    "validate_source_registry",
    VALIDATOR_PATH,
)

validator = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(validator)


class SourceRegistryTests(unittest.TestCase):

    def setUp(self):
        self.errors = []
        self.warnings = []

        self.error_patch = patch.object(
            validator,
            "errors",
            self.errors,
        )
        self.warning_patch = patch.object(
            validator,
            "warnings",
            self.warnings,
        )
        self.ids_patch = patch.object(
            validator,
            "source_ids",
            set(),
        )
        self.references_patch = patch.object(
            validator,
            "source_references",
            [],
        )

        self.error_patch.start()
        self.warning_patch.start()
        self.ids_patch.start()
        self.references_patch.start()

        self.addCleanup(self.error_patch.stop)
        self.addCleanup(self.warning_patch.stop)
        self.addCleanup(self.ids_patch.stop)
        self.addCleanup(self.references_patch.stop)

        self.temp_dir = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp_dir.cleanup)

        self.record_path = (
            Path(self.temp_dir.name) / "src-example-001.json"
        )

    def valid_record(self):
        return {
            "source_id": "src-example-001",
            "source_title": "Example Reference",
            "source_reference_type": "scientific_reference",
            "publication_year": 2025,
            "access_date": "2026-11-17",
            "url": "https://example.org/reference",
        }

    def validate_record(self, record):
        validator.validate_source_record(
            self.record_path,
            record,
        )

    def test_valid_source_record(self):
        self.validate_record(self.valid_record())
        self.assertEqual(self.errors, [])

    def test_missing_required_field(self):
        record = self.valid_record()
        del record["source_title"]

        self.validate_record(record)

        self.assertTrue(
            any("Missing required field: source_title" in e
                for e in self.errors)
        )

    def test_invalid_source_id(self):
        record = self.valid_record()
        record["source_id"] = "INVALID ID"

        self.validate_record(record)

        self.assertTrue(
            any("source_id must follow" in e for e in self.errors)
        )

    def test_filename_must_match_source_id(self):
        record = self.valid_record()
        record["source_id"] = "src-different-name"

        self.validate_record(record)

        self.assertTrue(
            any("Filename must match" in e for e in self.errors)
        )

    def test_duplicate_source_id(self):
        record = self.valid_record()

        self.validate_record(record)
        self.validate_record(record)

        self.assertTrue(
            any("Duplicate source_id" in e for e in self.errors)
        )

    def test_invalid_source_type(self):
        record = self.valid_record()
        record["source_reference_type"] = "unknown_type"

        self.validate_record(record)

        self.assertTrue(
            any("Invalid source_reference_type" in e
                for e in self.errors)
        )

    def test_source_type_with_list_does_not_crash(self):
        record = self.valid_record()
        record["source_reference_type"] = ["scientific_reference"]

        self.validate_record(record)

        self.assertTrue(self.errors)

    def test_invalid_publication_year(self):
        record = self.valid_record()
        record["publication_year"] = "2025"

        self.validate_record(record)

        self.assertTrue(
            any("publication_year" in e for e in self.errors)
        )

    def test_invalid_access_date(self):
        record = self.valid_record()
        record["access_date"] = "17-11-2026"

        self.validate_record(record)

        self.assertTrue(
            any("access_date" in e for e in self.errors)
        )

    def test_invalid_url(self):
        record = self.valid_record()
        record["url"] = "not-a-url"

        self.validate_record(record)

        self.assertTrue(
            any("valid HTTP or HTTPS" in e for e in self.errors)
        )

    def test_unexpected_field(self):
        record = self.valid_record()
        record["invented_field"] = "unexpected"

        self.validate_record(record)

        self.assertTrue(
            any("Unexpected field" in e for e in self.errors)
        )

    def test_non_object_source_record(self):
        self.validate_record(["not", "an", "object"])

        self.assertTrue(
            any("must be a JSON object" in e for e in self.errors)
        )

    def test_valid_source_reference(self):
        reference = {
            "source_id": "src-example-001",
            "reference_role": "scientific_clarification",
            "printed_page": "25",
            "pdf_page": 30,
        }

        validator.validate_reference(
            "test-content.json",
            reference,
            0,
        )

        self.assertEqual(self.errors, [])
        self.assertEqual(
            validator.source_references,
            [("test-content.json [source_references[0]]",
              "src-example-001")],
        )

    def test_invalid_reference_role(self):
        reference = {
            "source_id": "src-example-001",
            "reference_role": "unsupported_role",
        }

        validator.validate_reference(
            "test-content.json",
            reference,
            0,
        )

        self.assertTrue(
            any("Invalid reference_role" in e for e in self.errors)
        )

    def test_reference_role_with_list_does_not_crash(self):
        reference = {
            "source_id": "src-example-001",
            "reference_role": ["supporting_source"],
        }

        validator.validate_reference(
            "test-content.json",
            reference,
            0,
        )

        self.assertTrue(self.errors)

    def test_invalid_reference_source_id(self):
        reference = {
            "source_id": "invalid",
            "reference_role": "supporting_source",
        }

        validator.validate_reference(
            "test-content.json",
            reference,
            0,
        )

        self.assertTrue(
            any("Invalid source_id format" in e for e in self.errors)
        )

    def test_invalid_pdf_page(self):
        reference = {
            "source_id": "src-example-001",
            "reference_role": "supporting_source",
            "pdf_page": 0,
        }

        validator.validate_reference(
            "test-content.json",
            reference,
            0,
        )

        self.assertTrue(
            any("pdf_page must be a positive integer" in e
                for e in self.errors)
        )

    def run_registry_integration_test(self, referenced_source_id):
        data_dir = Path(self.temp_dir.name) / "chemistry-data"
        records_dir = data_dir / "sources" / "records"
        records_dir.mkdir(parents=True)

        source_record = {
            "source_id": "src-existing-source",
            "source_title": "Existing Test Source",
            "source_reference_type": "scientific_reference",
        }

        content_record = {
            "content_id": "test-content",
            "source_references": [
                {
                    "source_id": referenced_source_id,
                    "reference_role": "supporting_source",
                }
            ],
        }

        source_path = records_dir / "src-existing-source.json"
        content_path = data_dir / "test-content.json"

        source_path.write_text(
            json.dumps(source_record),
            encoding="utf-8",
        )
        content_path.write_text(
            json.dumps(content_record),
            encoding="utf-8",
        )

        with (
            patch.object(validator, "DATA_DIR", data_dir),
            patch.object(validator, "RECORDS_DIR", records_dir),
            redirect_stdout(StringIO()),
        ):
            return validator.main()

    def test_missing_referenced_source_fails_registry_validation(self):
        result = self.run_registry_integration_test("src-missing-source")

        self.assertEqual(result, 1)
        self.assertTrue(
            any("Referenced source does not exist: src-missing-source" in e
                for e in self.errors)
        )

    def test_existing_referenced_source_passes_registry_validation(self):
        result = self.run_registry_integration_test("src-existing-source")

        self.assertEqual(result, 0)
        self.assertEqual(self.errors, [])

    def test_malformed_json(self):
        path = Path(self.temp_dir.name) / "broken.json"
        path.write_text('{"source_id": ', encoding="utf-8")

        parsed_files = validator.load_json_files([path])

        self.assertEqual(parsed_files, {})
        self.assertTrue(
            any("Cannot read valid JSON" in e for e in self.errors)
        )


if __name__ == "__main__":
    unittest.main()
