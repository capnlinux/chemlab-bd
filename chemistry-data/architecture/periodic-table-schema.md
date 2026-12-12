# ChemLab BD — Periodic Table Data Schema

## 1. Purpose

This document defines the structure and validation principles
for the shared Periodic Table scientific dataset.

The dataset supports SSC, HSC and future learning levels.

## 2. Element records

Each chemical element must have an independent record.

### Required fields

- element_id
- atomic_number
- symbol
- name_en
- name_bn
- group
- period
- block
- element_category
- standard_atomic_weight
- source_references
- verification_status
- publication_status

### Optional fields

- natural_occurrence_status (optional during initial data migration)

- representative_mass_number
- electron_configuration
- shell_distribution
- discovery_information
- notes

## 3. Field definitions

### element_id

A stable identifier based on atomic number.

Example: element-011.

### atomic_number

A positive integer identifying the element.
It must be unique across the dataset.

### symbol

The standard chemical symbol, preserving correct capitalization.

Example: Na.

### name_en and name_bn

English and Bengali element names.

### group

An integer from 1 to 18, or null when a conventional
group assignment is not applicable.

### period

An integer from 1 to 7.

### block

One of:

- s
- p
- d
- f

### natural_occurrence_status

Describes the strength and extent of documented natural
occurrence on Earth, independently of artificial production.

Natural occurrence includes the element present in its
uncombined elemental form and in naturally occurring compounds,
minerals, water, the atmosphere, and living matter. It does not
mean that the pure element must occur naturally.

Allowed values:

- established
- trace
- not_established
- uncertain

Definitions:

- established: natural occurrence is well documented beyond
  merely trace quantities.
- trace: natural occurrence is documented only in very small
  quantities or through limited natural production.
- not_established: no established natural occurrence is known.
- uncertain: available evidence does not support a confident
  classification.

### Isotope production

Artificial production is an isotope-level property, not an
element-level classification. A naturally occurring element may
also have artificially produced isotopes.

When isotope records are introduced, production and occurrence
information should be represented at the isotope level rather
than in the periodic-table element record.

The natural_occurrence_status field describes natural occurrence
of the element and remains independent of isotope production.

### element_category

A controlled classification describing the element.

The vocabulary will be defined separately.

### standard_atomic_weight

A structured value with an explicit status:

- single_value
- interval
- not_assigned

Numerical values and interval bounds must be stored as
decimal strings to preserve published precision.

See Section 7 for the required representation.

### electron_configuration

A structured representation of the electron configuration
of the ground-state neutral atom.

Required fields:

- state: ground_state_neutral_atom
- notation: full_orbital_notation or noble_gas_shorthand
- value: electron configuration as a string

Supported notation values:

- full_orbital_notation: complete orbital configuration,
  for example 1s1.
- noble_gas_shorthand: configuration using a preceding
  noble-gas core, for example [Ne] 3s1.

Use a consistent orbital notation. Do not label a full
configuration as noble-gas shorthand.

Known ground-state exceptions must be preserved.
Do not generate configurations solely by applying a simplified
orbital filling order.

### shell_distribution

An array of positive integers representing electron counts
in successive occupied principal shells.

The first array position represents shell 1, the second
represents shell 2, and so on.

For a neutral atom, the sum of all entries must equal
the atomic number.

Example for sodium:

[2, 8, 1]

Do not confuse shell distribution with orbital
electron configuration.

### source_references

An array of source-reference objects connecting the element
record to independent source records defined in
learning-content-schema.md.

Each object must contain:

- source_id
- reference_role

Optional citation-specific fields:

- printed_page
- pdf_page
- notes

The source_id must identify an existing source record.

Do not duplicate bibliographic information inside this array.
Each source reference must represent one source independently.

Example:

[
  {
    "source_id": "src-example-001",
    "reference_role": "scientific_clarification",
    "printed_page": "25"
  }
]

The example identifier is illustrative and must not be
used until its corresponding source record exists.

### verification_status and publication_status

These follow the controlled vocabularies defined in
learning-content-schema.md.

## 4. Data integrity rules

1. The dataset must contain 118 distinct elements.
2. Atomic numbers must cover 1 through 118 exactly once.
3. Element symbols must be unique.
4. Element identifiers must be stable.
5. Missing scientific values must not be fabricated.
6. Scientific properties must have traceable sources.
7. Unverified records must not be presented as approved.
8. Bengali names and scientific notation must be reviewed.
9. Element data must remain independent of learning activities
   and student progress.
10. Changes to scientific records must not silently alter
    student activity definitions.

## 5. Data representation

Each element is stored as an individual JSON file.

Example filename:

element-011.json

The JSON structure must follow this specification.

## 6. Element category vocabulary

The following values define the initial ChemLab BD
classification vocabulary:

- alkali_metal
- alkaline_earth_metal
- transition_metal
- post_transition_metal
- metalloid
- reactive_nonmetal
- halogen
- noble_gas
- lanthanoid
- actinoid
- unknown

Each element receives one primary category in this dataset.

These categories are a project classification convention,
not a claim that every scientific classification system
uses identical boundaries.

Where classification is disputed or depends on convention,
the record must include an explanatory note and supporting
source references.

## 7. Periodic table group assignment convention

ChemLab BD adopts the Sc-Y-Lu-Lr convention for Group 3.

The Group 3 assignments are:

- Scandium (Sc): Period 4
- Yttrium (Y): Period 5
- Lutetium (Lu): Period 6
- Lawrencium (Lr): Period 7

Lanthanum (La) and actinium (Ac) are placed in the
f-block series and are not assigned to Group 3.

This is the project's chosen periodic-table convention.
It must not be presented as the only universally accepted
arrangement.

The convention must be supported by scientific references.
Changes to this convention require an explicit schema review.

## 8. Atomic weight and mass number representation

Standard atomic weight and mass number are different
scientific quantities. They must not be treated as interchangeable.

### standard_atomic_weight

This field must support three states:

1. single_value: one numerical standard atomic weight.
2. interval: lower and upper numerical bounds.
3. not_assigned: no standard atomic weight is assigned.

The stored value must preserve the source's published precision.

Atomic weight is a relative quantity and must not be labelled
as a mass in grams or kilograms.

### representative_mass_number

An optional positive integer.

This may be used when a periodic table displays a bracketed
mass number for an element without an assigned standard
atomic weight.

It must not be presented as a standard atomic weight.

### Data integrity

1. An interval must contain both lower and upper bounds.
2. The lower bound must not exceed the upper bound.
3. A single value must contain exactly one numerical value.
4. An unassigned standard atomic weight must not contain
   numerical bounds or a numerical value.
5. A representative mass number must be a positive integer.
6. The source and convention used for displayed values must
   be recorded.

## 9. Standard atomic weight JSON structure

The standard_atomic_weight field is required in every
element record.

Its value must be an object with one of three structures.

### Single value

{
  "status": "single_value",
  "value": "22.98976928"
}

### Interval

{
  "status": "interval",
  "lower": "35.446",
  "upper": "35.457"
}

### Not assigned

{
  "status": "not_assigned"
}

Values are decimal strings to preserve published precision.

Each structure must contain only the fields applicable
to its status. Missing values must not be replaced with zero.

Representative mass number remains a separate optional
integer field.
