import importlib.util
import json
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MODULE_PATH = ROOT / "tools" / "validate_periodic_table.py"

spec = importlib.util.spec_from_file_location(
    "validate_periodic_table",
    MODULE_PATH,
)
validator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(validator)


class PeriodicTableValidatorTests(unittest.TestCase):

    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.root = Path(self.temp_dir.name)

        self.elements_dir = self.root / "elements"
        self.sources_dir = self.root / "sources"

        self.elements_dir.mkdir()
        self.sources_dir.mkdir()

        self.source_id = "src-test-source"

        self.write_source(self.source_id)
        self.write_element(self.valid_hydrogen())

    def tearDown(self):
        self.temp_dir.cleanup()

    def write_json(self, directory, filename, data):
        path = directory / filename
        path.write_text(
            json.dumps(data, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
        return path

    def write_source(self, source_id):
        self.write_json(
            self.sources_dir,
            f"{source_id}.json",
            {"source_id": source_id},
        )

    def valid_hydrogen(self):
        return {
            "element_id": "element-001",
            "atomic_number": 1,
            "symbol": "H",
            "name_en": "Hydrogen",
            "name_bn": "হাইড্রোজেন",
            "group": 1,
            "period": 1,
            "block": "s",
            "element_category": "reactive_nonmetal",
            "standard_atomic_weight": {
                "status": "interval",
                "lower": "1.00784",
                "upper": "1.00811",
            },
            "electron_configuration": {
                "state": "ground_state_neutral_atom",
                "notation": "full_orbital_notation",
                "value": "1s1",
            },
            "shell_distribution": [1],
            "source_references": [
                {
                    "source_id": self.source_id,
                    "reference_role": "scientific_clarification",
                    "notes": "Test reference.",
                }
            ],
            "verification_status": "source_identified",
            "publication_status": "draft",
        }

    def write_element(self, record, filename="element-001.json"):
        return self.write_json(self.elements_dir, filename, record)

    def validate(self, complete=False):
        return validator.validate_dataset(
            self.elements_dir,
            self.sources_dir,
            require_complete=complete,
        )

    def error_text(self, result):
        return "\n".join(result["errors"])

    def test_valid_hydrogen_record(self):
        result = self.validate()

        self.assertEqual(result["errors"], [])
        self.assertEqual(result["unique_elements"], 1)

    def test_missing_element_fields(self):
        record = self.valid_hydrogen()
        del record["name_bn"]
        self.write_element(record)

        result = self.validate()

        self.assertIn("Missing required field: name_bn", self.error_text(result))

    def test_unexpected_element_field(self):
        record = self.valid_hydrogen()
        record["invented_field"] = "unexpected"
        self.write_element(record)

        result = self.validate()

        self.assertIn("Unexpected field: invented_field", self.error_text(result))

    def test_valid_natural_occurrence_statuses(self):
        for status in (
            "established",
            "trace",
            "not_established",
            "uncertain",
        ):
            with self.subTest(status=status):
                record = self.valid_hydrogen()
                record["natural_occurrence_status"] = status
                self.write_element(record)
                result = self.validate()
                self.assertEqual(result["errors"], [])

    def test_invalid_natural_occurrence_status(self):
        record = self.valid_hydrogen()
        record["natural_occurrence_status"] = "mostly_natural"
        self.write_element(record)
        result = self.validate()
        self.assertIn(
            "Invalid natural_occurrence_status",
            self.error_text(result),
        )

    def test_natural_occurrence_status_must_be_string(self):
        record = self.valid_hydrogen()
        record["natural_occurrence_status"] = None
        self.write_element(record)
        result = self.validate()
        self.assertIn(
            "Invalid natural_occurrence_status",
            self.error_text(result),
        )

    def test_retired_artificial_production_status_is_rejected(self):
        record = self.valid_hydrogen()
        record["artificial_production_status"] = "documented"
        self.write_element(record)
        result = self.validate()
        self.assertIn(
            "Unexpected field: artificial_production_status",
            self.error_text(result),
        )

    def test_natural_occurrence_status_remains_optional(self):
        record = self.valid_hydrogen()
        record.pop("natural_occurrence_status", None)
        self.write_element(record)
        result = self.validate()
        self.assertEqual(result["errors"], [])

    def test_invalid_element_category(self):
        record = self.valid_hydrogen()
        record["element_category"] = "metal_or_nonmetal"
        self.write_element(record)

        result = self.validate()

        self.assertIn("Invalid element_category", self.error_text(result))

    def test_boolean_atomic_number_rejected(self):
        record = self.valid_hydrogen()
        record["atomic_number"] = True
        self.write_element(record)

        result = self.validate()

        self.assertIn("atomic_number must be an integer", self.error_text(result))

    def test_invalid_atomic_weight_interval(self):
        record = self.valid_hydrogen()
        record["standard_atomic_weight"] = {
            "status": "interval",
            "lower": "2.0",
            "upper": "1.0",
        }
        self.write_element(record)

        result = self.validate()

        self.assertIn("lower value exceeds upper value", self.error_text(result))

    def test_atomic_weight_must_be_decimal_string(self):
        record = self.valid_hydrogen()
        record["standard_atomic_weight"] = {
            "status": "single_value",
            "value": 1.008,
        }
        self.write_element(record)

        result = self.validate()

        self.assertIn("must be a decimal string", self.error_text(result))

    def test_invalid_electron_configuration(self):
        record = self.valid_hydrogen()
        record["electron_configuration"]["notation"] = "aufbau_guess"
        self.write_element(record)

        result = self.validate()

        self.assertIn("Invalid electron-configuration notation", self.error_text(result))

    def test_shell_distribution_must_match_atomic_number(self):
        record = self.valid_hydrogen()
        record["shell_distribution"] = [2]
        self.write_element(record)

        result = self.validate()

        self.assertIn("shell_distribution sum must equal", self.error_text(result))

    def test_unknown_source_reference(self):
        record = self.valid_hydrogen()
        record["source_references"][0]["source_id"] = "src-missing-source"
        self.write_element(record)

        result = self.validate()

        self.assertIn("Unknown source_id", self.error_text(result))

    def test_invalid_source_id_format(self):
        record = self.valid_hydrogen()
        record["source_references"][0]["source_id"] = "src-Invalid_ID"
        self.write_element(record)

        result = self.validate()

        self.assertIn("Invalid source_id format", self.error_text(result))

    def test_invalid_reference_role(self):
        record = self.valid_hydrogen()
        record["source_references"][0]["reference_role"] = "unverified"
        self.write_element(record)

        result = self.validate()

        self.assertIn("Invalid reference_role", self.error_text(result))

    def test_invalid_pdf_page(self):
        record = self.valid_hydrogen()
        record["source_references"][0]["pdf_page"] = True
        self.write_element(record)

        result = self.validate()

        self.assertIn("pdf_page must be a positive integer", self.error_text(result))

    def test_duplicate_atomic_number(self):
        second = self.valid_hydrogen()
        second["element_id"] = "element-001"
        self.write_element(second, "element-002.json")

        result = self.validate()

        self.assertIn("Duplicate atomic_number", self.error_text(result))

    def test_duplicate_symbol(self):
        second = self.valid_hydrogen()
        second["atomic_number"] = 2
        second["element_id"] = "element-002"
        second["symbol"] = "H"
        second["name_en"] = "Helium"
        second["name_bn"] = "হিলিয়াম"
        second["group"] = 18
        second["standard_atomic_weight"] = {
            "status": "single_value",
            "value": "4.002602",
        }
        second["electron_configuration"]["value"] = "1s2"
        second["shell_distribution"] = [2]

        self.write_element(second, "element-002.json")

        result = self.validate()

        self.assertIn("Duplicate element symbol", self.error_text(result))

    def test_source_filename_must_match_source_id(self):
        (self.sources_dir / f"{self.source_id}.json").rename(
            self.sources_dir / "incorrect-name.json"
        )

        result = self.validate()

        self.assertIn("Source filename must match source_id", self.error_text(result))

    def test_development_mode_allows_missing_elements(self):
        result = self.validate(complete=False)

        self.assertEqual(result["errors"], [])
        self.assertEqual(len(result["missing_elements"]), 117)
        self.assertEqual(len(result["warnings"]), 1)

    def test_complete_mode_rejects_missing_elements(self):
        result = self.validate(complete=True)

        self.assertTrue(
            any("Missing atomic numbers" in item for item in result["errors"])
        )


    def test_malformed_element_json(self):
        (self.elements_dir / "element-002.json").write_text(
            '{"atomic_number": ',
            encoding="utf-8",
        )

        result = self.validate()

        self.assertTrue(
            any("Could not read valid JSON" in item for item in result["errors"])
        )

    def test_invalid_source_record_id(self):
        self.write_json(
            self.sources_dir,
            "bad_source.json",
            {"source_id": "Bad_Source"},
        )

        result = self.validate()

        self.assertTrue(
            any("src-lowercase-hyphenated format" in item
                for item in result["errors"])
        )

    def test_invalid_printed_page(self):
        record = self.valid_hydrogen()
        record["source_references"][0]["printed_page"] = True
        self.write_element(record)

        result = self.validate()

        self.assertIn(
            "printed_page must be a non-empty string or positive integer",
            self.error_text(result),
        )


if __name__ == "__main__":
    unittest.main()
