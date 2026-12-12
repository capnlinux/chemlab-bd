import importlib.util
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
from unittest.mock import patch


ROOT = Path(__file__).resolve().parents[1]
MODULE_PATH = ROOT / "tools" / "validate_element_profiles.py"

spec = importlib.util.spec_from_file_location(
    "validate_element_profiles",
    MODULE_PATH,
)
validator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(validator)


class ElementProfileValidatorTests(unittest.TestCase):

    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.root = Path(self.temp_dir.name)

        self.profiles_dir = self.root / "profiles"
        self.elements_dir = self.root / "elements"
        self.sources_dir = self.root / "sources"
        self.catalogue_path = self.root / "element-property-catalogue.json"

        self.profiles_dir.mkdir()
        self.elements_dir.mkdir()
        self.sources_dir.mkdir()

        self.write_json(
            self.root,
            "element-property-catalogue.json",
            {
                "catalogue_id": "test-property-catalogue",
                "properties": [
                    {
                        "property_id": "density",
                        "property_name": "Density",
                        "value_type": "quantitative",
                        "canonical_unit": "kg/m3",
                        "conditions_required": True,
                        "condition_guidance": "Specify temperature and pressure.",
                    },
                    {
                        "property_id": "hardness",
                        "property_name": "Hardness",
                        "value_type": "quantitative",
                        "canonical_unit": None,
                        "conditions_required": True,
                        "condition_guidance": "Specify scale and test method.",
                    },
                    {
                        "property_id": "physical-state",
                        "property_name": "Physical state",
                        "value_type": "qualitative",
                        "canonical_unit": None,
                        "conditions_required": True,
                        "condition_guidance": "Specify temperature and pressure.",
                    },
                ],
            },
        )

        self.write_json(
            self.elements_dir,
            "element-001.json",
            {"element_id": "element-001"},
        )

        self.write_json(
            self.sources_dir,
            "src-test-source.json",
            {"source_id": "src-test-source"},
        )

        self.write_profile(self.valid_profile())

        self.patches = [
            patch.object(validator, "PROFILE_DIR", self.profiles_dir),
            patch.object(validator, "ELEMENT_DIR", self.elements_dir),
            patch.object(validator, "SOURCE_DIR", self.sources_dir),
            patch.object(
                validator,
                "PROPERTY_CATALOGUE_PATH",
                self.catalogue_path,
            ),
        ]

        for item in self.patches:
            item.start()

    def tearDown(self):
        for item in reversed(self.patches):
            item.stop()

        self.temp_dir.cleanup()

    def write_json(self, directory, filename, data):
        path = directory / filename
        path.write_text(
            json.dumps(data, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
        return path

    def valid_reference(self):
        return {
            "source_id": "src-test-source",
            "reference_role": "supporting_source",
        }

    def valid_claim(self):
        return {
            "claim_id": "claim-test-001",
            "content_en": "Hydrogen is a chemical element.",
            "curriculum_alignment": "supplementary",
            "source_references": [self.valid_reference()],
            "verification_status": "source_identified",
            "publication_status": "draft",
        }

    def valid_property(self, catalogue_property_id="density", **overrides):
        definitions = {
            "density": {
                "property_name": "Density",
                "value": "1.0",
                "value_type": "quantitative",
                "unit": "kg/m3",
            },
            "hardness": {
                "property_name": "Hardness",
                "value": "2.0",
                "value_type": "quantitative",
            },
            "physical-state": {
                "property_name": "Physical state",
                "value": "Gas",
                "value_type": "qualitative",
            },
        }

        if catalogue_property_id not in definitions:
            raise ValueError(
                f"Unknown test catalogue property: {catalogue_property_id}"
            )

        record = {
            "property_id": "property-test-001",
            "catalogue_property_id": catalogue_property_id,
            **definitions[catalogue_property_id],
            "conditions": "At 20 °C and 1 atm.",
            "source_references": [self.valid_reference()],
            "verification_status": "source_identified",
            "publication_status": "draft",
        }
        record.update(overrides)
        return record

    def valid_profile(self):
        return {
            "profile_id": "element-001-profile",
            "element_id": "element-001",
            "verification_status": "source_identified",
            "publication_status": "draft",
            "chemical_properties": [self.valid_claim()],
        }

    def write_profile(self, record, filename="element-001-profile.json"):
        return self.write_json(self.profiles_dir, filename, record)

    def validate(self):
        output = StringIO()

        with redirect_stdout(output):
            result = validator.main()

        return result, output.getvalue()

    def test_valid_profile(self):
        result, output = self.validate()

        self.assertEqual(result, 0)
        self.assertIn("PASSED", output)

    def test_malformed_profile_json(self):
        path = self.profiles_dir / "element-001-profile.json"
        path.write_text("{invalid json", encoding="utf-8")

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Could not read JSON", output)

    def test_profile_root_must_be_object(self):
        self.write_profile(
            ["not", "an", "object"],
        )

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Record must be a JSON object", output)

    def test_unknown_element(self):
        profile = self.valid_profile()
        profile["element_id"] = "element-999"
        profile["profile_id"] = "element-999-profile"
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Unknown element_id", output)

    def test_unknown_source_reference(self):
        profile = self.valid_profile()
        profile["chemical_properties"][0]["source_references"][0][
            "source_id"
        ] = "src-missing-source"
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Unknown source_id", output)

    def test_malformed_verification_status_does_not_crash(self):
        profile = self.valid_profile()
        profile["verification_status"] = ["verified"]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Invalid verification_status", output)

    def test_malformed_curriculum_alignment_does_not_crash(self):
        profile = self.valid_profile()
        profile["chemical_properties"][0][
            "curriculum_alignment"
        ] = ["supplementary"]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Invalid curriculum_alignment", output)

    def test_malformed_reference_role_does_not_crash(self):
        profile = self.valid_profile()
        profile["chemical_properties"][0]["source_references"][0][
            "reference_role"
        ] = {"role": "supporting_source"}
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Invalid reference_role", output)

    def test_malformed_property_value_type_does_not_crash(self):
        profile = self.valid_profile()
        profile["physical_properties"] = [
            self.valid_property(value_type=["quantitative"])
        ]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Invalid value_type", output)

    def test_malformed_property_value_type_object_does_not_crash(self):
        profile = self.valid_profile()
        profile["physical_properties"] = [
            self.valid_property(value_type={"type": "quantitative"})
        ]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Invalid value_type", output)

    def test_quantitative_property_requires_unit(self):
        property_record = self.valid_property()
        property_record.pop("unit")

        profile = self.valid_profile()
        profile["physical_properties"] = [property_record]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("must include a unit", output)

    def test_qualitative_property_rejects_unit(self):
        profile = self.valid_profile()
        profile["physical_properties"] = [
            self.valid_property(
                "physical-state",
                unit="metres",
            )
        ]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("must not have a unit", output)

    def test_hardness_does_not_require_canonical_unit(self):
        profile = self.valid_profile()
        profile["physical_properties"] = [
            self.valid_property("hardness")
        ]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 0, output)
        self.assertIn("PASSED", output)

    def test_unknown_catalogue_property_id(self):
        property_record = self.valid_property()
        property_record["catalogue_property_id"] = "unknown-property"

        profile = self.valid_profile()
        profile["physical_properties"] = [property_record]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Unknown catalogue_property_id", output)

    def test_property_name_must_match_catalogue(self):
        profile = self.valid_profile()
        profile["physical_properties"] = [
            self.valid_property(property_name="Wrong name")
        ]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("property_name does not match", output)

    def test_property_value_type_must_match_catalogue(self):
        profile = self.valid_profile()
        profile["physical_properties"] = [
            self.valid_property(value_type="estimated")
        ]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("value_type does not match", output)

    def test_catalogue_required_conditions_must_be_present(self):
        property_record = self.valid_property()
        property_record.pop("conditions")

        profile = self.valid_profile()
        profile["physical_properties"] = [property_record]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Catalogue requires non-empty measurement conditions", output)

    def test_property_unit_must_match_canonical_unit(self):
        profile = self.valid_profile()
        profile["physical_properties"] = [
            self.valid_property(unit="g/cm3")
        ]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("unit does not match the catalogue canonical_unit", output)

    def test_hardness_rejects_unit_when_catalogue_has_no_canonical_unit(self):
        profile = self.valid_profile()
        profile["physical_properties"] = [
            self.valid_property("hardness", unit="Mohs")
        ]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("must not specify a unit", output)

    def test_malformed_application_category_does_not_crash(self):
        profile = self.valid_profile()
        profile["applications"] = [
            {
                "application_id": "application-test-001",
                "application_category": ["industrial"],
                "material_scope": "elemental_form",
                "claim": self.valid_claim(),
            }
        ]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Invalid application_category", output)

    def test_malformed_material_scope_does_not_crash(self):
        profile = self.valid_profile()
        profile["applications"] = [
            {
                "application_id": "application-test-001",
                "application_category": "industrial",
                "material_scope": {"scope": "elemental_form"},
                "claim": self.valid_claim(),
            }
        ]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Invalid material_scope", output)

    def test_malformed_learning_level_does_not_crash(self):
        profile = self.valid_profile()
        profile["learning_explanations"] = [
            {
                "explanation_id": "explanation-test-001",
                "learning_level": ["ssc"],
                "content_bn": "পরীক্ষামূলক ব্যাখ্যা।",
                "curriculum_alignment": "supplementary",
                "source_references": [self.valid_reference()],
                "verification_status": "source_identified",
                "publication_status": "draft",
            }
        ]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Invalid learning_level", output)

    def test_duplicate_claim_id(self):
        profile = self.valid_profile()
        second_claim = self.valid_claim()
        second_claim["content_en"] = "A second test claim."

        profile["interesting_facts"] = [second_claim]
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Duplicate claim_id", output)

    def test_published_content_requires_verified_status(self):
        profile = self.valid_profile()
        profile["publication_status"] = "published"
        self.write_profile(profile)

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Published content must have", output)

    def test_profile_filename_must_match_profile_id(self):
        profile = self.valid_profile()
        self.write_profile(profile, "incorrect-name.json")

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Filename must match profile_id", output)

    def test_multiple_profiles_for_same_element(self):
        second = self.valid_profile()
        second["profile_id"] = "element-001-profile-copy"
        self.write_profile(second, "element-001-profile-copy.json")

        result, output = self.validate()

        self.assertEqual(result, 1)
        self.assertIn("Multiple profiles found", output)


if __name__ == "__main__":
    unittest.main()
