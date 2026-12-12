# ChemLab BD — System Architecture

Status: Initial architecture baseline
Application: React + JavaScript + Vite
Content format: JSON and Markdown
Initial target: Bangladesh SSC Chemistry
Languages: Bengali and English

## 1. Project Objective

ChemLab BD is a bilingual educational chemistry platform.

Its planned features include:
- Interactive periodic table.
- SSC curriculum and chapter exploration.
- Chemistry concepts and learning materials.
- Virtual chemistry experiments.
- Chemical formula and equation validation.
- Quizzes and student learning progress.

Scientific content must remain separate from application presentation.

## 2. Architecture Overview

    STUDENT
       |
       v
    REACT FRONTEND
       |
       v
    CONTENT ACCESS LAYER
       |
       v
    CHEMISTRY DATA
       |
       +-- Periodic Table
       +-- Curriculum
       +-- Learning Content
       +-- Experiments
       +-- Sources
       |
       v
    VALIDATION AND TESTS

    FUTURE (NOT IMPLEMENTED)

    OPTIONAL BACKEND API
       |
       v
    DATABASE

## 3. Repository Responsibilities

### chemistry-data/

Authoritative structured chemistry and educational content.

- periodic-table/: Element records and profiles.
- curricula/: Curriculum metadata and textbook references.
- ssc/chapters/: Structured chapter records.
- ssc/concepts/: Chemistry concepts.
- ssc/topics/: Learning topics.
- ssc/learning-content/: Educational explanations.
- ssc/experiments/: Reserved for structured experiment records.
- sources/records/: Source registry.
- architecture/: Chemistry data schemas.

### frontend/

React application responsible for:
- User interface and navigation.
- Language selection.
- Displaying educational content.
- Periodic-table interactions.
- Virtual experiment presentation.

The frontend must not become the permanent authority for scientific facts.

### backend/

Currently empty. Reserved for future server-side functionality.

### tools/ and tests/

Automated validation, testing, linting and build checks.

### documentation/

Application and software documentation.

Software architecture belongs in documentation/architecture/.
Chemistry schemas remain in chemistry-data/architecture/.

## 4. Current Data Ownership

### Periodic Table

The existing frontend loads element records and profiles from
chemistry-data/periodic-table/.

This is the preferred pattern: authoritative data stays outside the UI.

### Curriculum

Canonical curriculum metadata exists under:

chemistry-data/curricula/nctb/ssc/

Frontend chapter lists currently exist under:

frontend/src/data/curricula/

These files are not exact duplicates.

Canonical 2026 records contain metadata and source references.
Frontend files contain chapter entries used by ChapterExplorer.jsx.

Do not replace or delete frontend files until chapter content has
been mapped into the authoritative content architecture.

Structured chapter coverage is currently incomplete.

### Experiments

The Silver Chloride simulation currently uses:

- frontend/src/data/reactions/silver-chloride.json
- frontend/src/components/experiments/SilverChlorideLab.jsx

The 2017-2018 experiment catalogue is a Markdown reference:

chemistry-data/curricula/nctb/ssc/2017-2018/experiments/experiment-catalog.md

It is not a structured experiment database.

ExperimentRunner.jsx and frontend/src/data/experiments.js also exist,
but are not currently connected to the main application.

Future structured experiment records should live in
chemistry-data/ssc/experiments/.

The long-term goal is one reusable experiment renderer.

## 5. Target Frontend Organization

This is a target direction, not an instruction to move files immediately.

    frontend/src/
    |-- app/
    |-- components/
    |-- features/
    |   |-- dashboard/
    |   |-- periodic-table/
    |   |-- curriculum/
    |   |-- learning/
    |   |-- experiments/
    |   |-- progress/
    |-- services/
    |   |-- content/
    |-- hooks/
    |-- i18n/
    |-- styles/
    |-- main.jsx

Do not create empty directories or move files just to match this diagram.
Inspect imports and dependencies before structural changes.

## 6. Content Access and Data Flow

The intended flow is:

    Authoritative content records
              |
              v
       Content access modules
              |
              v
       Data mapping and validation
              |
              v
       React feature components
              |
              v
          Student interface

Content access modules should eventually provide consistent functions
for retrieving elements, profiles, curricula, chapters, learning content
and experiments.

Initially, these modules can use static JSON imports and Vite.

A remote API is not currently necessary.

## 7. Future Backend

A backend may become necessary for:

- Student accounts and authentication.
- Persistent learning progress.
- Saved activities.
- Teacher or administrator content management.
- Shared data across devices.

Possible future technologies:
- Python.
- FastAPI.
- PostgreSQL.

These are provisional choices, not current dependencies.

Do not introduce a backend or database solely to serve static educational
content that the frontend can already load.

## 8. Virtual Experiment Architecture

Scientific definitions and visual presentation must remain separate.

A structured experiment record should eventually support:

- Stable experiment identifier.
- Curriculum and chapter references.
- Reactants and products.
- Balanced chemical equation.
- Reaction classification.
- Observations and explanations.
- Scientific source references.
- Review and implementation status.
- Simulation capabilities and safety constraints.

The simulation must not invent reaction outcomes.

Invalid, incompatible or unsuitable inputs must produce a clear safe
failure state rather than a misleading reaction.

All experiments are educational virtual models, not instructions for
unsupervised physical experimentation.

## 9. Validation and Quality Assurance

Automated validation should check:

- Data structure and required fields.
- Unique identifiers.
- Source references.
- Curriculum relationships.
- Experiment records.
- Frontend code and application builds.

Scientific equations, observations and explanations also require
appropriate source verification and review.

Existing main validation command:

tools/run_full_validation.sh

## 10. Development Roadmap

### Phase 1 - Architecture baseline

- [x] Inspect repository structure.
- [x] Identify frontend technology.
- [x] Identify existing data layers.
- [x] Identify curriculum duplication.
- [x] Identify experiment implementation.
- [ ] Review and approve this document.

### Phase 2 - Content architecture

- Define curriculum-to-chapter relationships.
- Map frontend chapter lists to authoritative records.
- Complete structured chapter coverage.
- Define structured experiment records.
- Establish content access modules.

### Phase 3 - Frontend architecture

- Separate application composition from features.
- Introduce reusable content access modules.
- Consolidate experiment rendering.
- Improve shared language handling.
- Preserve existing working features.

### Phase 4 - Chemistry learning features

- Complete element profiles.
- Develop bilingual chemistry fundamentals.
- Build chapter learning pages.
- Expand learning content.
- Develop safe virtual experiments.
- Implement formula and equation validation.

### Phase 5 - Student features

- Quizzes and practice.
- Learning progress.
- Saved activities.
- Accounts, if required.

### Phase 6 - Backend and infrastructure

Only when justified by actual requirements:

- Define API contracts.
- Implement backend services.
- Introduce persistent storage.
- Integrate authentication.
- Prepare deployment architecture.

## 11. Architecture Decisions

| ID | Decision | Reason |
|---|---|---|
| ADR-001 | Keep React and Vite | Existing application works |
| ADR-002 | Keep chemistry data separate from UI | Avoid duplicated scientific facts |
| ADR-003 | Use JSON initially | Existing records and validators use it |
| ADR-004 | Keep chemistry schemas in chemistry-data/architecture/ | They describe data models |
| ADR-005 | Keep software architecture in documentation/architecture/ | It describes the application |
| ADR-006 | Defer backend and database | Not currently required |
| ADR-007 | Migrate content incrementally | Protect existing functionality |
| ADR-008 | Use reusable experiment rendering | Avoid duplicated experiment UI |

## 12. Change Policy

Before changing existing content or application structure:

1. Inspect original files and references.
2. Identify the authoritative record.
3. Check all imports and consumers.
4. Preserve identifiers where possible.
5. Back up files before modifying them.
6. Update relevant validation rules.
7. Run tests and validation.
8. Verify the affected application feature.

Never delete content merely because another file appears similar.
