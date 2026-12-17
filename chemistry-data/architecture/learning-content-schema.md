# ChemLab BD — Learning Content Schema

## 1. Purpose

Define a reusable, curriculum-independent structure for chemistry
learning content across SSC and HSC.

The frontend must use the same learning interface for different
curricula. Curriculum-specific content must remain separate.

## 2. Core entities

### Curriculum
- curriculum_id
- authority
- country
- education_level
- subject
- language
- edition
- edition_year
- record_status

### Chapter index

A Chapter index represents the table of contents for one curriculum
edition and language version. It is stored as `chapter-index.json`
alongside the corresponding `curriculum.json`.

Required index fields:
- schema_version
- chapter_index_id
- curriculum_id
- chapters

Each chapter index entry contains:
- chapter_number
- title_en
- textbook_page_start

Optional entry fields:
- title_bn
- textbook_page_end
- chapter_id

The `chapter_id` field links to a detailed Chapter record when one
exists. It must reference a Chapter belonging to the same curriculum
and chapter number.

A Chapter index is a lightweight curriculum navigation structure.
It must not duplicate detailed Chapter, Topic or Learning Content
records.

Chapter indexes are maintained for active curriculum editions.
Historical textbook indexes may be retained as reference records.

### Chapter
- chapter_id
- curriculum_id
- chapter_number
- title_en
- title_bn
- textbook_page_start
- textbook_page_end
- content_status
- topic_ids

The topic_ids field contains references to Topic records.
It must not contain duplicated Topic objects.

### Concept

A Concept represents a stable scientific idea independently of
curriculum, textbook edition, chapter placement or language.

- concept_id
- title_en
- title_bn
- description_en
- description_bn
- source_references
- verification_status
- publication_status

A Concept must not contain curriculum-specific chapter placement.
Curriculum-specific Topic records link to a Concept using concept_id.
A single Concept may be referenced by multiple Topics.

### Topic
- topic_id
- concept_id
- chapter_id
- title_en
- title_bn
- topic_type
- learning_objectives
- prerequisites
- content_status
- learning_content_ids
- source_references
- verification_status
- publication_status

A Topic may also contain these optional relationship arrays:

- experiment_ids
- question_ids
- assessment_ids
- knowledge_connection_ids

Each array contains identifiers of independent records.
An identifier must refer to an existing record of the corresponding type.
These optional arrays may be omitted when no related records exist.

A bilingual independent record uses topic_ids to reference the
corresponding language-specific Topic records. The referenced Topics
must share the same concept_id. This allows one shared record to be
used by students in both supported languages.

Topic records must not duplicate the complete content of the
independent records they reference.

### Learning content

Learning content contains instructional material presented as
part of a Topic. Each learning-content item has its own identifier.

Supported learning-content types:

- theory
- concept_explanation
- equation
- worked_example
- diagram
- animation

Experiments, Questions, Assessments and Knowledge connections are
independent record types. They are linked to Topics through their
relationship identifier arrays; they are not learning-content items.

Each learning-content item must have:

- content_id
- content_type
- content_origin
- title_en
- title_bn
- content_en
- content_bn
- source_references
- verification_status
- publication_status

The content_en and content_bn fields contain the respective
language versions of the instructional material.

Supported content origins:

- textbook_derived
- original_supplementary
- adapted_from_source

Use these common fields for theory, explanations, equations,
worked examples, diagrams and animations.

Questions, Experiments, Assessments and Knowledge connections
retain their independent records and their own metadata.

### Experiment
- experiment_id
- title_en
- title_bn
- topic_ids
- reaction_data_reference (optional)
- objective
- simulation_type
- textbook_observations
- simulated_observations
- simulation_assumptions
- explanation
- scientific_notes
- safety_notes
- source_references
- verification_status
- publication_status

The following fields must contain bilingual objects with en and bn
values:

- objective
- textbook_observations
- simulated_observations
- simulation_assumptions
- explanation
- scientific_notes
- safety_notes

reaction_data_reference is optional. When provided, it must be a
stable identifier for reaction data, not a machine-specific file path.

topic_ids references the corresponding language-specific Topic
records for the same concept.

Textbook observations and simulated observations must remain
separate. Simulated observations must never be presented as
actual laboratory results.

Experiments must be independent records, not embedded inside
chapter metadata or learning-content records.

### Question
- question_id
- topic_ids
- question_type
- question_text
- options (required for MCQs; otherwise optional)
- correct_answer (required for MCQs; otherwise optional)
- explanation
- model_answer (required for non-MCQs; otherwise optional)
- suggested_marks
- difficulty
- question_origin
- source_references
- exam_reference
- verification_status
- publication_status

question_text and explanation must be bilingual objects with
en and bn values.

For MCQs, options must be a list of four option objects.
Each option object must contain:

- option_id
- text
- explanation

The text and explanation fields in each option must be bilingual
objects with en and bn values. option_id must be unique within
the Question record.

For MCQs, correct_answer must identify the correct option using
its option_id. The correct answer must be explicitly identified.

For non-MCQ questions, model_answer must contain the bilingual
model answer. correct_answer may be omitted when it is not
applicable to the question type.

suggested_marks is optional. When provided, it must be a
positive number.

For questions with question_origin = past_board_exam,
exam_reference must identify:

- examination_year
- education_board
- paper
- question_number, when available

exam_reference is optional for other question origins.

Do not label an original practice question as a past board question.

Supported question types:

- MCQ
- short_answer
- descriptive
- creative
- numerical
- equation_balancing

Supported question origins:

- textbook
- past_board_exam
- original_practice
- supplementary

question_origin describes where the question comes from.
content_origin describes how the learning content was produced.
These fields serve different purposes and must not be treated
as interchangeable.

A bilingual Question record references the corresponding
language-specific Topic records through topic_ids. The question
must not be duplicated into separate English and Bengali records.

### Assessment
- assessment_id
- title_en
- title_bn
- topic_ids
- question_items
- instructions
- duration_minutes
- total_marks
- assessment_type
- evaluation_rules
- verification_status
- publication_status

instructions and evaluation_rules must be bilingual objects
with en and bn values.

Each question item must contain:

- question_id
- order
- assigned_marks

Each question item references an existing Question record
using question_id. It must not duplicate the question content.

The same question may receive different assigned marks
in different assessments.

order must be unique within an assessment.
assigned_marks must be a positive number.

The total_marks value must equal the sum of assigned_marks
when all question items are compulsory.

If students may select questions or sections, evaluation_rules
must describe the selection rules and how the total marks
are calculated.

An assessment references reusable bilingual Question records.
It must not duplicate the complete question content.

### Knowledge connection
- connection_id
- source_topic_ids
- target_topic_ids
- relationship
- explanation
- source_references
- verification_status
- publication_status

source_topic_ids and target_topic_ids are arrays of
language-specific Topic identifiers.

The Topic records within each array must share the same concept_id.
The source and target concepts must be different.

explanation must be a bilingual object with en and bn values.

A Knowledge connection is one shared bilingual record, not
separate English and Bengali records.

## 3. Controlled vocabularies

These classifications belong to ChemLab BD. They are not official
NCTB classifications.

### record_status
- active
- archived
- superseded

### content_status
- not_started
- indexed
- in_development
- content_complete
- under_review

### content_type

- theory
- concept_explanation
- equation
- worked_example
- diagram
- animation

These values classify standalone learning-content records.
Questions, Experiments and Assessments are independent entities.

### topic_type
- concept
- theory
- calculation
- practical
- application
- revision

### assessment_type
- topic_quiz
- chapter_test
- model_test
- board_exam_practice
- diagnostic_test

### difficulty

Applies to individual Question records only. These are internal
learning classifications, not official examination difficulty labels.

- foundation
- easy
- medium
- challenging

### knowledge_connection_relationship

- prerequisite
- builds_on
- extends
- application
- revision
- contrasts

These relationships describe how two learning topics are connected.
They are ChemLab BD classifications, not official curriculum labels.

### simulation_type

- particle_model
- reaction_simulation
- observation_simulation
- graph_simulation
- calculation_model
- interactive_model

These classify software simulation approaches. They do not imply
that a simulation reproduces an actual laboratory experiment.

### source_reference_type

- official_curriculum
- textbook
- board_exam
- scientific_reference
- research_paper
- other

These values classify the referenced source itself. They are
separate from reference_role, which describes why a source is cited.

## 4. Verification and publication statuses

These are independent fields.

### verification_status

- not_reviewed
- source_identified
- image_verification_pending
- scientific_review_pending
- clarification_required
- verified

### publication_status

- draft
- in_development
- ready_for_review
- published
- withdrawn

Scientific verification does not automatically authorize publication.
Publication requires appropriate content review as well.

A topic must not be treated as scientifically approved merely
because its chapter is visible in the curriculum explorer.

## 5. Source records and source references

Source records and source references are separate entities.

### 5.1 Source records

A source record describes an identifiable publication,
document, website or other reference material.

Every source record must be stored independently.

Required fields:

- source_id
- source_title
- source_reference_type

Additional fields when applicable:

- curriculum_id
- edition
- author
- publisher
- publication_year
- url
- access_date
- notes

The source_id must be unique and stable across the dataset.

### 5.2 Source references

A source reference connects a content record to an existing
source record.

Each source reference must contain:

- source_id
- reference_role

Additional fields when applicable:

- printed_page
- pdf_page
- notes

The source_id must identify an existing source record.
Do not duplicate the source record's bibliographic details
inside a source reference.

Supported reference roles:

- primary_curriculum_source
- supporting_source
- scientific_clarification
- historical_reference

A content record may reference multiple sources.
Each source reference must be a separate object.

Page numbers and citation-specific notes belong to the
source reference because they may differ between uses
of the same source.

Textbook source material is for verification and attribution.
Published lesson explanations must be original.

## 6. Separation of responsibilities

chemistry-data/
    Curriculum research and source verification.

frontend/src/data/
    Structured data consumed by the frontend.

frontend/src/components/
    Reusable presentation and interaction components.

## 7. Architectural rules

1. SSC and HSC use the same learning engine.
2. Curriculum data remains independent.
3. Experiments are independent records.
4. Assessments are independent records.
5. Every topic can contain multiple learning-content types.
6. Every scientific claim must retain its source and verification status.
7. Unverified content must not be presented as approved.
8. Do not invent textbook content, observations or past examination questions.
9. The application must distinguish textbook material from original
   supplementary explanations and questions.
10. Schema changes must not silently break existing experiment data.

## 8. Periodic Table module

The Periodic Table is a shared scientific reference and learning
module. It is not restricted to one curriculum, textbook edition
or education level.

SSC and HSC learning experiences may use the same element records
while presenting different levels of explanation and activities.

### 8.1 Core data responsibilities

The module has four distinct responsibilities:

1. Element data: structured scientific properties of chemical elements.
2. Learning resources: original explanations, diagrams, memory
   techniques and mnemonics.
3. Learning activities: quizzes, matching exercises, ordering
   challenges and other interactive learning tasks.
4. Student progress: individual learning history, revision status
   and activity performance.

Student progress belongs to a future user-data system. It must
not be stored in the shared scientific element dataset.

### 8.2 Element data principles

1. The dataset must support all 118 officially recognised elements.
2. Every element must have a unique, stable identifier.
3. Atomic number must be stored as a unique property.
4. Element names must support English and Bengali.
5. Element records should support symbol, atomic number,
   standard atomic weight, group, period, block and category.
6. Electron configuration and shell distribution should be
   supported as structured properties.
7. Properties that do not apply or are not established must not
   be represented by invented values.
8. Element facts must retain source references and verification
   status.
9. The same element record must be reusable across the interactive
   table, lessons, quizzes and memory activities.
10. Scientific data must remain separate from mnemonics,
    explanations and student-generated material.

### 8.3 Learning and memorisation principles

The module should support:

- Group-wise and period-wise learning.
- Element name and symbol association.
- Atomic-number ordering exercises.
- Bengali and English mnemonics.
- Chunking and spaced-repetition activities.
- Interactive identification and recall games.
- Learning experiences appropriate to SSC and HSC levels.

Mnemonics and memory aids are supplementary learning resources.
They must not replace scientifically verified element data.

### 8.4 Verification and publication

Element properties and learning resources must have independent
source references and verification status.

Unverified element properties must not be presented as approved
scientific facts.

Original memory aids and student-submitted contributions must
remain distinguishable from verified scientific information.

## Topic hierarchy

A topic may include the optional field `parent_topic_id` to identify its
parent topic. The referenced topic must exist, belong to the same chapter,
and must not create a self-reference or a parent-child cycle. Topics without
this field are top-level topics. Language-specific topic records should
maintain their own valid parent references.

