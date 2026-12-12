# ChemLab BD — Source Registry Schema

## 1. Purpose

Define a reusable registry of identifiable sources used
throughout ChemLab BD.

The registry supports curriculum research, scientific
verification, educational content, experiments, questions,
periodic-table data and other learning resources.

Source records must remain independent of the content
records that reference them.

## 2. Data organisation

Each source must be stored as an individual JSON file.

Directory:

chemistry-data/sources/records/

Filename format:

{source_id}.json

Example:

src-example-001.json

The filename must match the source_id inside the record.

## 3. Required fields

Every source record must contain:

- source_id
- source_title
- source_reference_type

## 4. Optional fields

The following fields may be included when applicable:

- curriculum_id
- edition
- author
- publisher
- publication_year
- url
- access_date
- notes

Do not invent missing bibliographic information.

## 5. Field definitions

### source_id

A stable, unique identifier for the source.

Identifiers must begin with:

src-

Example:

src-iupac-periodic-table

Once assigned, an identifier must not be silently changed
or reused for a different source.

### source_title

The identifiable title of the publication, document,
website or reference material.

### source_reference_type

Must use one of the controlled values defined in
learning-content-schema.md:

- official_curriculum
- textbook
- board_exam
- scientific_reference
- research_paper
- other

### curriculum_id

Identifies the relevant curriculum when applicable.

### edition

Identifies the specific edition or version of the source
when applicable.

### author

The credited author or responsible organisation.

### publisher

The publisher or issuing organisation when applicable.

### publication_year

The documented year of publication.

Use a four-digit integer.

Do not use a guessed year.

### url

The source's direct web address when applicable.

### access_date

The date the online source was accessed.

Use ISO 8601 date format:

YYYY-MM-DD

### notes

Additional bibliographic or verification information.

## 6. Source-reference relationships

Content records must reference sources using source_id.

A source reference must contain:

- source_id
- reference_role

Optional citation-specific fields:

- printed_page
- pdf_page
- notes

The reference_role must use the controlled vocabulary
defined in learning-content-schema.md.

Page numbers and citation-specific notes belong to the
reference, not the source record.

Every referenced source_id must resolve to an existing
source record.

## 7. Data integrity rules

1. Every source_id must be unique.
2. Every source record must have a matching filename.
3. Every source_reference must resolve to an existing source.
4. Source types must use the approved vocabulary.
5. Reference roles must use the approved vocabulary.
6. Missing bibliographic details must not be fabricated.
7. Different editions of a publication must be distinguishable.
8. Different publications must have separate source records.
9. A source record must not contain duplicated content records.
10. Source records must remain independent of frontend presentation.

## 8. Copyright and attribution

Recording a source does not grant permission to reproduce it.

Textbooks and other protected materials may be used for
research and verification subject to applicable law.

Published ChemLab BD explanations, diagrams and learning
materials must follow the project's copyright and content
policy.

Source attribution does not replace permission when permission
is legally required.

## 9. Example source record

The following is an illustrative structural example only.
It is not an actual scientific source record.

{
  "source_id": "src-example-001",
  "source_title": "Example Scientific Reference",
  "source_reference_type": "scientific_reference",
  "author": "Example Author",
  "publisher": "Example Publisher",
  "publication_year": 2025
}
