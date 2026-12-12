#!/usr/bin/env python3

"""Read-only content-completeness audit for ChemLab BD element profiles."""

import json
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PROFILE_DIR = ROOT / "chemistry-data/periodic-table/profiles"

EXPECTED_ELEMENTS = range(1, 119)

CONTENT_SECTIONS = [
    "discovery_history",
    "name_origin",
    "physical_properties",
    "chemical_properties",
    "applications",
    "biological_relevance",
    "environmental_relevance",
    "interesting_facts",
    "learning_explanations",
]

CLAIM_SECTIONS = [
    "discovery_history",
    "name_origin",
    "chemical_properties",
    "biological_relevance",
    "environmental_relevance",
    "interesting_facts",
    "applications",
]


def nonempty(value):
    if isinstance(value, str):
        return bool(value.strip())
    if isinstance(value, (list, dict)):
        return bool(value)
    return value is not None


def records_from(value):
    if isinstance(value, list):
        return [item for item in value if isinstance(item, dict)]
    if isinstance(value, dict):
        return [value]
    return []


def claim_from(record):
    nested = record.get("claim")
    return nested if isinstance(nested, dict) else record


def percentage(part, whole):
    return f"{(part / whole * 100):.1f}%" if whole else "0.0%"


def print_counter(title, counter):
    print(f"\n{title}")
    if not counter:
        print("  No records.")
        return
    for key, count in sorted(counter.items(), key=lambda item: str(item[0])):
        print(f"  {key}: {count}")


def main():
    files = {
        int(path.name.split("-")[1]): path
        for path in PROFILE_DIR.glob("element-*-profile.json")
        if path.name.split("-")[1].isdigit()
    }

    profiles = []
    read_errors = []

    for number in EXPECTED_ELEMENTS:
        path = files.get(number)

        if path is None:
            continue

        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            read_errors.append(f"{path.name}: {exc}")
            continue

        if isinstance(data, dict):
            profiles.append((number, path, data))
        else:
            read_errors.append(f"{path.name}: top-level JSON is not an object")

    profile_verification = Counter()
    profile_publication = Counter()
    section_counts = Counter()
    claim_verification = Counter()
    claim_publication = Counter()

    profiles_with_content = 0
    profiles_without_content = 0
    total_claims = 0
    claims_with_references = 0
    claims_without_references = 0
    explanations = 0
    explanations_with_bn = 0
    explanations_without_bn = 0
    claims_with_bn = 0

    for number, path, profile in profiles:
        profile_verification[profile.get("verification_status", "<missing>")] += 1
        profile_publication[profile.get("publication_status", "<missing>")] += 1

        has_content = False

        for section in CONTENT_SECTIONS:
            value = profile.get(section)

            if nonempty(value):
                has_content = True

            records = records_from(value)
            section_counts[section] += len(records)

        if has_content:
            profiles_with_content += 1
        else:
            profiles_without_content += 1

        for section in CLAIM_SECTIONS:
            for record in records_from(profile.get(section)):
                claim = claim_from(record)
                total_claims += 1

                claim_verification[
                    claim.get("verification_status", "<missing>")
                ] += 1
                claim_publication[
                    claim.get("publication_status", "<missing>")
                ] += 1

                references = claim.get("source_references")
                if isinstance(references, list) and references:
                    claims_with_references += 1
                else:
                    claims_without_references += 1

                if nonempty(claim.get("content_bn")) or nonempty(
                    claim.get("title_bn")
                ):
                    claims_with_bn += 1

        for record in records_from(profile.get("learning_explanations")):
            explanations += 1

            if nonempty(record.get("content_bn")):
                explanations_with_bn += 1
            else:
                explanations_without_bn += 1

    print("=" * 64)
    print("CHEMLAB BD — ELEMENT PROFILE CONTENT AUDIT")
    print("READ-ONLY REPORT: no files were modified")
    print("=" * 64)

    print("\nPROFILE FILE COVERAGE")
    print(f"Expected element profiles: {len(EXPECTED_ELEMENTS)}")
    print(f"Profile files found:       {len(files)}")
    print(f"Profiles successfully read: {len(profiles)}")
    print(f"Missing profile files:     {len(EXPECTED_ELEMENTS) - len(files)}")
    print(f"Read/format errors:        {len(read_errors)}")

    print("\nEDUCATIONAL CONTENT COVERAGE")
    print(f"Profiles with content:    {profiles_with_content}")
    print(f"Profiles without content: {profiles_without_content}")
    print(
        "Profiles with content:   "
        f"{percentage(profiles_with_content, len(profiles))}"
    )

    print("\nCONTENT RECORDS BY SECTION")
    for section in CONTENT_SECTIONS:
        print(f"  {section}: {section_counts[section]}")

    print("\nLEARNING EXPLANATION BENGALI COVERAGE")
    print(f"Total learning explanations: {explanations}")
    print(f"With content_bn:             {explanations_with_bn}")
    print(f"Without content_bn:          {explanations_without_bn}")
    print(
        "Bengali coverage:           "
        f"{percentage(explanations_with_bn, explanations)}"
    )

    print("\nCLAIM COVERAGE")
    print(f"Total claims counted:       {total_claims}")
    print(f"Claims with source refs:    {claims_with_references}")
    print(f"Claims without source refs: {claims_without_references}")
    print(
        "Claims with source refs:    "
        f"{percentage(claims_with_references, total_claims)}"
    )
    print(f"Claims with Bengali fields: {claims_with_bn}")

    print_counter("PROFILE VERIFICATION STATUS", profile_verification)
    print_counter("PROFILE PUBLICATION STATUS", profile_publication)
    print_counter("CLAIM VERIFICATION STATUS", claim_verification)
    print_counter("CLAIM PUBLICATION STATUS", claim_publication)

    if read_errors:
        print("\nREAD/FORMAT ERRORS")
        for message in read_errors:
            print(f"  - {message}")

    print("\n" + "=" * 64)
    print("AUDIT COMPLETE — no data or schema changes made.")
    print("=" * 64)


if __name__ == "__main__":
    main()
