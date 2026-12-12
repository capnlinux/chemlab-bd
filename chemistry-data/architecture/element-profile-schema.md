# ChemLab BD — Element Profile Schema

## 1. Purpose

This schema defines extended educational profiles for the 118
chemical elements.

An element profile provides historical context, physical and
chemical properties, applications, environmental and biological
relevance, interesting facts and student-friendly explanations.

The profile supplements the core scientific element record.
It must not duplicate information unnecessarily.

## 2. Data organisation

Profiles are stored separately from core element records.

chemistry-data/
    architecture/
        element-profile-schema.md
    periodic-table/
        elements/
            element-001.json
            element-002.json
        profiles/
            element-001-profile.json
            element-002-profile.json

Each profile must reference an existing element record using
element_id.

Each element may have one primary educational profile.

## 3. Profile record structure

### Required fields

- profile_id
- element_id
- verification_status
- publication_status

### Optional fields

- discovery_history
- name_origin
- physical_properties
- chemical_properties
- applications
- biological_relevance
- environmental_relevance
- interesting_facts
- learning_explanations
- notes

Optional sections may be omitted when information is unavailable
or not applicable.

Do not create empty sections merely to make every profile look
complete.

## 4. Field definitions

### profile_id

A stable identifier for the profile.

Format:

element-001-profile

The identifier must correspond to the associated element.

### element_id

References the stable element identifier in the core periodic
table dataset.

The referenced element record must exist.

### verification_status and publication_status

These use the controlled vocabularies defined in
learning-content-schema.md.

Profile-level statuses describe the overall profile.
Individual educational claims must also have their own
verification and publication statuses.

## 5. Educational claim structure

Historical statements, explanations, applications, facts and
other educational claims must use a consistent structure.

A claim object contains:

Required fields:

- claim_id
- content_en
- curriculum_alignment
- source_references
- verification_status
- publication_status

Optional fields:

- title_en
- content_bn
- title_bn
- notes

Rules:

1. claim_id must be unique within its profile.
2. content_en must contain a meaningful educational statement.
3. content_bn may contain an original Bengali explanation.
4. Bengali explanations must preserve scientific meaning.
5. Every factual scientific or historical claim must have
   supporting source references.
6. A source must support the specific claim it references.
7. Unverified claims must not be published as established facts.
8. Missing information must not be invented.
9. Historical uncertainty must be explained rather than hidden.

### curriculum_alignment vocabulary

- nctb_curriculum
- supplementary
- both
- not_applicable

This field identifies the relationship between a claim and
the NCTB curriculum. It does not describe the source's origin.

Rules:

1. Use nctb_curriculum for content directly relevant to the
   prescribed NCTB curriculum.
2. Use supplementary for additional scientific or educational
   information beyond the prescribed curriculum.
3. Use both when a claim supports curriculum learning and
   provides additional context.
4. Use not_applicable when curriculum alignment is not relevant.
5. Do not describe supplementary information as mandatory
   examination content.
6. Curriculum alignment must not be inferred from the source
   type alone.

## 6. Discovery history

The discovery_history section contains an array of educational
claim objects.

Claims should distinguish the following historical events
where relevant:

- First observation.
- Identification as a distinct element.
- First isolation.
- First laboratory synthesis.
- Discovery or identification by different contributors.
- Official recognition or naming.

Each historical claim must use the educational claim structure.

A claim should clearly identify the relevant contributor,
date or approximate period, location, method and historical
circumstances where the evidence supports those details.

Rules:

1. Do not assume that observation, identification and isolation
   happened at the same time.
2. Distinguish natural discovery from laboratory synthesis.
3. Acknowledge multiple contributors and earlier observations.
4. Record approximate dates as approximate.
5. Explain disputed historical attribution.
6. Do not invent a discoverer, date or location.
7. Each historical statement must have appropriate sources.

Separate claims should be used when different historical events
or contributors need independent verification.

## 7. Name origin

The name_origin section contains claims explaining:

- Element name etymology.
- Language of origin.
- Original meaning.
- Naming history.
- Relationship between the name and its discovery or properties.

Use the educational claim structure.

Do not present speculative etymology as established fact.

## 8. Physical properties

The physical_properties section contains structured scientific
measurements and qualitative observations.

Each property object must contain:

- property_id
- catalogue_property_id
- property_name
- value
- value_type
- source_references
- verification_status
- publication_status

Optional fields:

- unit
- conditions
- notes

### Property identifiers

- property_id uniquely identifies a specific property record
  within the element profile.
- catalogue_property_id references the canonical property_id
  in element-property-catalogue.json.
- property_name is the human-readable name and must agree
  with the referenced catalogue entry.
- A profile property_id must not be used as a substitute for
  catalogue_property_id.

### value_type vocabulary

- quantitative
- qualitative
- estimated
- range

Examples of properties:

- physical state
- appearance
- density
- melting point
- boiling point
- electrical conductivity
- thermal conductivity
- hardness
- magnetic properties

Rules:

1. All values must be stored as strings to preserve decimal
   precision, notation and descriptive text.
2. Quantitative values must include an explicit, appropriate
   unit.
3. Qualitative values must use clear descriptive text and
   must not be assigned artificial numerical units.
4. Estimated values and ranges must be identified accurately.
5. Measurement conditions must be recorded where relevant.
6. Temperature and pressure conditions must not be assumed.
7. Values that vary with allotrope, isotope, pressure or
   temperature must identify the relevant conditions.
8. Uncertain or estimated values must be identified.
9. Missing values must not be fabricated.
10. Do not duplicate standard atomic weight or electron
    configuration from the core element record.

A value_type of quantitative requires a unit.
A value_type of qualitative does not require a unit.
Estimated and range values must include units when they
represent physical measurements.

### Catalogue consistency rules

The element-property-catalogue.json file defines canonical
physical-property types.

1. Every physical-property record must reference an existing
   catalogue entry through catalogue_property_id.
2. property_name must match the referenced catalogue entry.
3. value_type must match the catalogue entry.
4. If conditions_required is true, conditions must be provided.
5. If canonical_unit is defined, the record's unit must match it.
6. If canonical_unit is null, do not invent a unit. A property
   such as hardness may instead describe its measurement scale
   and method in conditions.
7. Catalogue definitions do not establish that a property is
   known or applicable to every element.
8. Catalogue consistency does not establish scientific
   verification or publication approval.

## 9. Chemical properties

The chemical_properties section contains educational claims
about:

- Chemical reactivity.
- Typical oxidation states.
- Chemical bonding behaviour.
- Reactions with other substances.
- Important compounds.
- Chemical stability.
- Distinctive chemical behaviour.

Each item must use the educational claim structure.

Chemical equations, when included, must use scientifically
valid notation and be independently checked.

Descriptions must distinguish general chemical behaviour
from conditions under which a reaction occurs.

## 10. Applications

The applications section contains structured records describing
actual uses of an element or its compounds.

Each application object must contain:

- application_id
- application_category
- material_scope
- claim

Optional fields:

- examples
- limitations
- notes

The claim field must contain a complete educational claim
object as defined in Section 5.

This avoids duplicating claim fields and keeps source references,
verification and publication statuses consistent.

### application_category vocabulary

- everyday
- industrial
- medical
- scientific
- technological
- agricultural
- historical
- emerging

### material_scope vocabulary

- elemental_form
- compound
- alloy_or_mixture
- multiple_forms

Rules:

1. Identify whether the application uses the element itself,
   one of its compounds, an alloy or mixture, or multiple forms.
2. Do not imply that every application is common in everyday
   life.
3. Distinguish established applications from emerging research.
4. Medical applications must be described accurately and
   without unsupported health claims.
5. Historical applications must not be presented as current
   common practice.
6. Each application claim requires supporting sources.
7. Examples and limitations must not introduce unsupported
   factual claims.

## 11. Biological relevance

The biological_relevance section contains claims about:

- Biological roles.
- Presence in living organisms.
- Essential or non-essential status.
- Biological interactions.
- Effects of deficiency or excess, where scientifically
  established.

Use the educational claim structure.

Rules:

1. Distinguish an element's biological role from the role
   of its compounds.
2. Do not claim an element is essential without reliable
   scientific evidence.
3. Avoid unsupported medical or nutritional advice.
4. If biological relevance is unknown or not established,
   do not invent a role.

## 12. Environmental relevance

The environmental_relevance section contains claims about:

- Natural occurrence.
- Distribution in the environment.
- Environmental cycles.
- Environmental impact.
- Pollution or contamination.
- Environmental monitoring and applications.

Use the educational claim structure.

Distinguish natural occurrence from human-caused environmental
concentrations.

Environmental effects must be described in their appropriate
chemical and ecological context.

## 13. Interesting facts

The interesting_facts section contains short, scientifically
verified educational claims.

Each item must use the educational claim structure.

Facts should:

- Be accurate and relevant.
- Encourage scientific curiosity.
- Help students understand an element.
- Avoid misleading simplifications.
- Avoid repeating basic properties without educational value.

## 14. Learning explanations

The learning_explanations section contains original explanations
written for students.

Each explanation must contain:

- explanation_id
- learning_level
- content_bn
- curriculum_alignment
- source_references
- verification_status
- publication_status

Optional fields:

- title_bn
- content_en
- key_concepts
- notes

### learning_level vocabulary

- general
- ssc
- hsc

Rules:

1. Bengali explanations must use clear, natural language.
2. Scientific terminology must retain its correct meaning.
3. Explanations may simplify concepts but must not distort them.
4. SSC and HSC explanations may differ in depth.
5. Textbook content must not be copied without appropriate
   permission.
6. Explanations must be original educational writing.
7. Scientific claims within explanations require references.

## 15. Source references

All source references must follow the conventions defined in
learning-content-schema.md.

Each source reference must contain:

- source_id
- reference_role

Optional fields:

- printed_page
- pdf_page
- notes

Supported reference roles:

- primary_curriculum_source
- supporting_source
- scientific_clarification
- historical_reference

Rules:

1. Every source_id must resolve to an existing source record.
2. Source records must not be duplicated inside profiles.
3. References must support the specific claim or measurement.
4. Historical claims should use appropriate historical sources.
5. Numerical properties should use reliable scientific sources.
6. Applications should use sources relevant to the stated use.

## 16. Verification and publication

Profile-level verification and publication statuses must use
the shared vocabularies in learning-content-schema.md.

Individual claims and properties must have independent
verification and publication statuses.

A profile may contain both verified and unverified material.

Publication rules:

1. Unverified claims must not be presented as approved facts.
2. A profile must not be considered fully verified merely
   because one section has been reviewed.
3. Publishing a profile requires all visible claims to meet
   the project's publication requirements.
4. Content awaiting scientific review must remain unpublished.
5. Corrections must preserve traceability to supporting sources.

## 17. Data integrity rules

1. Every profile must reference an existing element.
2. Every element must have a stable profile identifier.
3. Claim identifiers must be unique within a profile.
4. Property identifiers must be unique within a profile.
5. Application identifiers must be unique within a profile.
6. All controlled vocabulary values must be valid.
7. All scientific claims must have traceable references.
8. Missing or uncertain information must not be fabricated.
9. Core element data must not be duplicated unnecessarily.
10. Educational explanations must remain separate from
    student progress and personal learning records.
11. Profiles must remain independent of frontend presentation.
12. All published educational content must follow the
    project's copyright and attribution rules.

## 18. Scientific and educational quality principles

ChemLab BD prioritises:

1. Scientific accuracy.
2. Traceable and appropriate sources.
3. Clear distinction between established facts and uncertainty.
4. Realistic descriptions of everyday and specialised uses.
5. Original Bengali explanations appropriate to the learner.
6. Clear distinction between an element and its compounds.
7. Appropriate separation of SSC and HSC learning depth.
8. Responsible presentation of medical, biological and
   environmental information.

An incomplete but accurately documented profile is preferable
to a complete-looking profile containing unsupported claims.
