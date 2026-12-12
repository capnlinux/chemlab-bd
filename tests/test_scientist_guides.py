import importlib.util
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
VALIDATOR_PATH = ROOT / "tools" / "validate_scientist_guides.py"
SPEC = importlib.util.spec_from_file_location("validate_scientist_guides", VALIDATOR_PATH)
validator = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(validator)


class ScientistGuideValidatorTests(unittest.TestCase):

    def setUp(self):
        self.errors = []
        self.error_patch = validator.errors
        validator.errors = self.errors
        self.addCleanup(self.restore_errors)

        self.concepts = {
            "concept-chemistry-fundamentals-001",
            "concept-periodic-table-001",
        }
        self.sources = {"src-example-history"}

    def restore_errors(self):
        validator.errors = self.error_patch

    def valid_date(self):
        return {
            "year": 1869,
            "date": None,
            "precision": "year",
            "is_approximate": False,
            "range_start_year": None,
            "range_end_year": None,
            "notes_en": "",
            "notes_bn": "",
        }

    def valid_record(self):
        biography = {
            section: {"en": "Documented biographical information.",
                      "bn": "নথিভুক্ত জীবনীসংক্রান্ত তথ্য।"}
            for section in validator.BIOGRAPHY_SECTIONS
        }
        return {
            "scientist_id": "example-scientist",
            "record_type": "scientist_guide",
            "name_en": "Example Scientist",
            "name_bn": "উদাহরণ বিজ্ঞানী",
            "introduction_en": "A historical scientist.",
            "introduction_bn": "একজন ঐতিহাসিক বিজ্ঞানী।",
            "biography": biography,
            "contributions": [{
                "contribution_id": "scientific-contribution",
                "title_en": "Scientific contribution",
                "title_bn": "বৈজ্ঞানিক অবদান",
                "description_en": "A documented contribution.",
                "description_bn": "একটি নথিভুক্ত অবদান।",
                "date": self.valid_date(),
            }],
            "chemistry_significance": {
                "en": "An important contribution to chemistry.",
                "bn": "রসায়নে একটি গুরুত্বপূর্ণ অবদান।",
            },
            "teaching_specialties": [{
                "specialty_id": "chemistry-history",
                "role": "primary",
                "title_en": "History of Chemistry",
                "title_bn": "রসায়নের ইতিহাস",
                "description_en": "Historical development of chemistry.",
                "description_bn": "রসায়নের ঐতিহাসিক বিকাশ।",
                "concept_ids": ["concept-chemistry-fundamentals-001"],
            }],
            "concept_ids": ["concept-chemistry-fundamentals-001"],
            "interesting_facts": [{
                "fact_id": "documented-fact",
                "fact_en": "A documented historical fact.",
                "fact_bn": "একটি নথিভুক্ত ঐতিহাসিক তথ্য।",
            }],
            "historical_accuracy_notes": {
                "en": "No special uncertainty identified.",
                "bn": "বিশেষ কোনো অনিশ্চয়তা শনাক্ত হয়নি।",
            },
            "source_references": [{
                "source_id": "src-example-history",
                "reference_role": "historical_reference",
            }],
            "verification_status": "source_identified",
            "publication_status": "draft",
        }

    def validate(self, record):
        validator.validate_scientist_record(
            Path("example-scientist.json"),
            record,
            self.concepts,
            self.sources,
            set(),
        )

    def test_empty_biography_section_allowed_in_both_languages(self):
        record = self.valid_record()
        section = sorted(validator.BIOGRAPHY_SECTIONS)[0]
        record["biography"][section] = {"en": "", "bn": ""}
        self.validate(record)
        self.assertEqual(self.errors, [])

    def test_one_sided_empty_biography_section_is_rejected(self):
        record = self.valid_record()
        section = sorted(validator.BIOGRAPHY_SECTIONS)[0]
        record["biography"][section] = {
            "en": "",
            "bn": "নথিভুক্ত তথ্য।",
        }
        self.validate(record)
        self.assertTrue(any(
            "must either both contain text or both be empty" in e
            for e in self.errors
        ))

    def test_non_string_biography_value_is_rejected(self):
        record = self.valid_record()
        section = sorted(validator.BIOGRAPHY_SECTIONS)[0]
        record["biography"][section] = {"en": None, "bn": ""}
        self.validate(record)
        self.assertTrue(any(
            "must both be strings" in e for e in self.errors
        ))

    def test_valid_record(self):
        self.validate(self.valid_record())
        self.assertEqual(self.errors, [])

    def test_missing_required_field(self):
        record = self.valid_record()
        del record["name_bn"]
        self.validate(record)
        self.assertTrue(any("Missing required field: name_bn" in e for e in self.errors))

    def test_invalid_date_precision(self):
        record = self.valid_record()
        record["contributions"][0]["date"]["precision"] = "century"
        self.validate(record)
        self.assertTrue(any("Invalid date precision" in e for e in self.errors))

    def test_approximate_year_requires_flag(self):
        record = self.valid_record()
        record["birth"] = self.valid_date()
        record["birth"]["precision"] = "approximate_year"
        self.validate(record)
        self.assertTrue(any("requires is_approximate=true" in e for e in self.errors))

    def test_exact_date_year_must_match(self):
        record = self.valid_record()
        date_record = self.valid_date()
        date_record.update({
            "year": 1869,
            "date": "1870-01-01",
            "precision": "exact",
        })
        record["birth"] = date_record
        self.validate(record)
        self.assertTrue(any("Date year must match year" in e for e in self.errors))

    def test_unknown_concept_is_rejected(self):
        record = self.valid_record()
        record["concept_ids"] = ["concept-not-registered"]
        self.validate(record)
        self.assertTrue(any("Unknown concept_id" in e for e in self.errors))

    def test_unknown_source_is_rejected(self):
        record = self.valid_record()
        record["source_references"][0]["source_id"] = "src-missing"
        self.validate(record)
        self.assertTrue(any("Unknown or invalid source_id" in e for e in self.errors))

    def test_invalid_specialty_role_is_rejected(self):
        record = self.valid_record()
        record["teaching_specialties"][0]["role"] = "expert"
        self.validate(record)
        self.assertTrue(any("role must be" in e for e in self.errors))

    def test_published_record_must_be_verified(self):
        record = self.valid_record()
        record["publication_status"] = "published"
        self.validate(record)
        self.assertTrue(any("must have verification_status 'verified'" in e
                            for e in self.errors))

    def test_duplicate_contribution_ids_are_rejected(self):
        record = self.valid_record()
        record["contributions"].append(dict(record["contributions"][0]))
        self.validate(record)
        self.assertTrue(any("Duplicate contribution_id" in e for e in self.errors))

    def test_empty_specialty_concept_list_is_rejected(self):
        record = self.valid_record()
        record["teaching_specialties"][0]["concept_ids"] = []
        self.validate(record)
        self.assertTrue(any("concept_ids must not be empty here" in e
                            for e in self.errors))


    def test_malformed_date_precision_does_not_crash(self):
        record = self.valid_record()
        record["contributions"][0]["date"]["precision"] = ["year"]
        self.validate(record)
        self.assertTrue(any("Invalid date precision" in e for e in self.errors))

    def test_malformed_reference_role_does_not_crash(self):
        record = self.valid_record()
        record["source_references"][0]["reference_role"] = ["historical_reference"]
        self.validate(record)
        self.assertTrue(any("Invalid reference_role" in e for e in self.errors))

    def test_malformed_specialty_role_does_not_crash(self):
        record = self.valid_record()
        record["teaching_specialties"][0]["role"] = ["primary"]
        self.validate(record)
        self.assertTrue(any("role must be" in e for e in self.errors))

    def test_malformed_portrait_asset_type_does_not_crash(self):
        record = self.valid_record()
        record["portrait"] = {
            "asset_id": "example-portrait",
            "asset_type": ["illustration"],
            "path": None,
            "alt_en": "An illustrative portrait.",
            "alt_bn": "একটি চিত্রভিত্তিক প্রতিকৃতি।",
            "attribution": None,
        }
        self.validate(record)
        self.assertTrue(any("portrait.asset_type" in e for e in self.errors))

    def test_malformed_verification_status_does_not_crash(self):
        record = self.valid_record()
        record["verification_status"] = ["verified"]
        self.validate(record)
        self.assertTrue(any("Invalid verification_status" in e for e in self.errors))

    def test_malformed_publication_status_does_not_crash(self):
        record = self.valid_record()
        record["publication_status"] = ["draft"]
        self.validate(record)
        self.assertTrue(any("Invalid publication_status" in e for e in self.errors))


if __name__ == "__main__":
    unittest.main()
