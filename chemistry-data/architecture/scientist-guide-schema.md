# Scientist Guide Data Schema

## 1. Purpose

Scientist Guides are reusable, bilingual educational characters representing
historical scientists. They help students understand chemistry concepts,
textbook topics, textbook questions, and numerical problems.

The system separates:

1. Historical scientist information.
2. Teaching specialities and concept associations.
3. Chemistry knowledge and learning content.
4. Interactive teaching functionality.

Scientist records must not contain duplicated textbook lessons or question
content. The shared ChemLab knowledge engine supplies that information.

Historical characters are educational representations, not impersonations.
Do not invent quotations or attribute undocumented statements to scientists.

## 2. Directory structure

Initial structure:

chemistry-data/
└── scientist-guides/
    └── scientists/
        ├── jabir-ibn-hayyan.json
        ├── marie-curie.json
        ├── dmitri-mendeleev.json
        ├── niels-bohr.json
        ├── john-dalton.json
        ├── antoine-lavoisier.json
        └── amedeo-avogadro.json

Architecture documentation:

chemistry-data/architecture/scientist-guide-schema.md

Each scientist must have one independent JSON record. Adding a scientist
must not require changing the record structure or creating a new UI component.

## 3. Required top-level fields

Every scientist record must contain:

- scientist_id
- record_type
- name_en
- name_bn
- introduction_en
- introduction_bn
- biography
- contributions
- chemistry_significance
- teaching_specialties
- concept_ids
- interesting_facts
- historical_accuracy_notes
- source_references
- verification_status
- publication_status

Optional fields:

- birth
- death
- portrait
- alternative_names
- additional_notes_en
- additional_notes_bn

## 4. Identity and historical dates

### scientist_id

A stable lowercase identifier using hyphens.

Examples:

- jabir-ibn-hayyan
- marie-curie
- dmitri-mendeleev

### record_type

Must be:

scientist_guide

### Names

Use separate English and Bangla fields. Alternative names may be included
when historically relevant.

### Birth and death

Historical dates must support uncertainty.

Suggested structure:

{
  "year": 1867,
  "date": null,
  "precision": "year",
  "is_approximate": false,
  "range_start_year": null,
  "range_end_year": null,
  "notes_en": "",
  "notes_bn": ""
}

The same date object must be used for birth, death and dated contributions.

Date rules:

- exact: year and ISO 8601 date are required.
- year: year is required; date and range fields are null.
- approximate_year: year is required; date and range fields are null;
  is_approximate must be true.
- date_range: range_start_year and range_end_year are required;
  year and date are null.
- unknown: year, date and range fields are null.

For exact, year and date_range precision, is_approximate must be false.
For unknown precision, is_approximate must be false.

Do not force an uncertain historical date into an exact date.
Use bilingual notes to explain the historical uncertainty.

Allowed precision values:

- exact
- year
- approximate_year
- date_range
- unknown

Rules:

- Do not invent exact dates when only a year is established.
- Use null for unknown values.
- Clearly identify approximate or disputed dates.
- Historical figures with uncertain identities or lifespans must not be
  forced into precise modern biographical dates.

Birth and death objects may also include bilingual place information:

{
  "place_en": "",
  "place_bn": ""
}

## 5. Introduction

Short bilingual introduction fields:

- introduction_en
- introduction_bn

These should provide a concise overview suitable for a scientist selection
card and profile header.

## 6. Biography

The biography must be structured rather than stored as one large paragraph.

Suggested structure:

{
  "early_life": {
    "en": "",
    "bn": ""
  },
  "education_and_career": {
    "en": "",
    "bn": ""
  },
  "historical_context": {
    "en": "",
    "bn": ""
  },
  "scientific_work": {
    "en": "",
    "bn": ""
  },
  "later_life_and_legacy": {
    "en": "",
    "bn": ""
  }
}

Each section must contain accurate, original explanations in both languages.
A section may be empty only when reliable historical information is
unavailable or the section is not applicable.

When a section is empty in both languages, explain the reason in the
scientist's historical_accuracy_notes, in both English and Bangla.

Do not manufacture biographical details to fill every section.

## 7. Contributions

Contributions must be structured, bilingual and independently identifiable.

Example:

{
  "contribution_id": "periodic-system",
  "title_en": "Development of the periodic system",
  "title_bn": "পর্যায় সারণির বিকাশ",
  "description_en": "",
  "description_bn": "",
  "date": {
    "year": 1869,
    "date": null,
    "precision": "year",
    "is_approximate": false,
    "range_start_year": null,
    "range_end_year": null,
    "notes_en": "",
    "notes_bn": ""
  }
}

Rules:

- Use stable contribution IDs within each scientist record.
- Explain what the scientist actually contributed.
- Distinguish individual work from collaborative discoveries.
- Distinguish historical theories from currently accepted scientific
  explanations.
- Do not present a historical model as modern scientific consensus.

## 8. Chemistry significance

Required bilingual fields:

{
  "en": "",
  "bn": ""
}

Explain why the scientist's work matters to chemistry education and
scientific development.

## 9. Teaching specialities

Each scientist has one or more teaching specialities.

Suggested structure:

{
  "specialty_id": "periodic-table",
  "role": "primary",
  "title_en": "Periodic Table",
  "title_bn": "পর্যায় সারণি",
  "description_en": "",
  "description_bn": "",
  "concept_ids": [
    "concept-periodic-table-001"
  ]
}

Allowed role values:

- primary
- related

Specialities describe the scientist's educational identity. They do not
restrict which chemistry questions the guide can answer.

All guides must be able to use the shared chemistry knowledge engine,
regardless of their historical speciality.

## 10. Canonical concept associations

The concept_ids field contains unique, curriculum-independent concept IDs.

Initial known concepts:

- concept-chemistry-fundamentals-001
- concept-matter-classification-001
- concept-elements-compounds-mixtures-001
- concept-atoms-molecules-ions-001
- concept-atomic-structure-subatomic-particles-001
- concept-isotopes-atomic-mass-001
- concept-radioactive-isotopes-uses-001
- concept-periodic-table-001
- concept-states-of-matter-001

Rules:

- Reference existing canonical concept IDs.
- Never use language-specific topic IDs as canonical concept associations.
- Concept associations are educational relationships, not claims that a
  historical scientist studied every modern form of the concept.
- Future concepts can be added without changing this schema.
- A guide may have an empty concept association list while still being
  developed, but it must not be published without appropriate teaching
  associations.

## 11. Interesting facts

Use bilingual structured records:

{
  "fact_id": "nobel-recognition",
  "fact_en": "",
  "fact_bn": ""
}

Facts must be historically supportable and educationally relevant.

Avoid myths, unsupported anecdotes and invented quotations.

## 12. Historical accuracy notes

Required bilingual fields:

{
  "en": "",
  "bn": ""
}

Use these notes to explain disputed authorship, uncertain dates,
collaborative discoveries, historical limitations or other important
qualifications.

For example:

- Jabir ibn Hayyan: distinguish traditional attribution of the Jabirian
  corpus from modern historical scholarship about its authorship.
- Marie Curie: acknowledge Pierre Curie's collaboration in the discovery
  of polonium and radium.
- Antoine Lavoisier: acknowledge Marie-Anne Paulze Lavoisier's important
  contributions and collaboration.
- John Dalton: distinguish his historical atomic model from modern
  understanding of atomic structure.

## 13. Sources

Use the central source registry.

Each reference must contain:

{
  "source_id": "src-example",
  "reference_role": "historical_reference",
  "notes": "Optional: explain which historical claims this source supports."
}

Only source_id and reference_role are required. The notes field is optional,
consistent with the central source-registry schema.

Allowed reference roles follow the existing source registry:

- primary_curriculum_source
- supporting_source
- scientific_clarification
- historical_reference

Do not duplicate bibliographic details in scientist records.

Do not invent source IDs. Every referenced source must exist in
chemistry-data/sources/records/.

Historical claims must be supported by reliable institutional, scholarly
or primary historical sources.

## 14. Portrait and illustration metadata

Optional structure:

{
  "asset_id": "scientist-marie-curie",
  "asset_type": "illustration",
  "path": null,
  "alt_en": "",
  "alt_bn": "",
  "attribution": null
}

The UI must support a missing portrait gracefully.

Do not embed large image data in JSON. Do not hardcode image URLs in React
components.

Illustrations must be clearly presented as educational representations,
not authentic historical photographs unless the asset is actually a
verified historical photograph.

## 15. Verification and publication

Use the existing learning-content status vocabulary.

verification_status:

- not_reviewed
- source_identified
- image_verification_pending
- scientific_review_pending
- clarification_required
- verified

publication_status:

- draft
- in_development
- ready_for_review
- published
- withdrawn

A scientist record must not be published until its historical information,
scientific contributions, bilingual content and source references have
been reviewed.

## 16. Teaching engine integration

Scientist records provide identity, biography, specialities and concept
associations.

They do not implement the teaching engine.

The future shared teaching engine must be able to:

1. Search available SSC learning content.
2. Retrieve textbook topics and questions.
3. Retrieve practice questions and experiment explanations.
4. Explain concepts in English or Bangla.
5. Solve supported numerical problems step by step.
6. Provide graphical explanations when suitable.
7. Produce appropriately structured SSC exam answers.
8. Acknowledge missing knowledge rather than fabricate answers.

The selected scientist changes the educational presentation, not the
underlying scientific facts or answer correctness.

Textbook questions must be linked to existing question records whenever
possible. Do not duplicate their complete content inside scientist records.

The system must distinguish verified source content, generated explanations
and simulated observations.

## 17. Validation requirements

A future Python validator must check:

- Valid JSON syntax.
- Required top-level fields.
- Unique scientist IDs.
- Filename and scientist_id consistency.
- Correct record_type.
- Bilingual field presence and non-empty content where required.
- Valid date precision and uncertainty fields.
- Valid contribution structures.
- Valid speciality roles.
- Unique concept IDs within each record.
- Concept IDs resolve to existing canonical concepts.
- Valid source reference structure and roles.
- Every source_id resolves in the central source registry.
- Allowed verification and publication statuses.
- Published records meet the required completeness rules.

Automated tests must include invalid records, missing fields, duplicate IDs,
unknown concepts and unresolved source references.

## 18. Extensibility

The architecture must support:

- Additional historical scientists.
- Scientists from different scientific disciplines in future.
- More teaching specialities.
- New canonical chemistry concepts.
- Future HSC curriculum content.
- Additional languages.
- New illustration assets.

Adding a scientist must require a new JSON record, not a new scientist-
specific React component.

The shared teaching engine must remain independent of the number of
scientist characters.
