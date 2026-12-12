# Chapter 2 — States of Matter / পদার্থের অবস্থা
## NCTB SSC Chemistry 2026 Textbook Coverage Matrix

**Scope:** English and Bengali editions (2026 revised curriculum)  
**Printed textbook pages:** 17–34  
**Status:** Verified against 2026 English and Bengali editions; bilingual learning content, comparison/experiment tables, and React SVG diagrams/curves implemented and validated.

### Status definitions

- **Covered:** Existing ChemLab content and visuals adequately teach the source material in both English and Bengali.
- **Partial:** Some material exists, but important details or representations are missing.
- **Missing:** No corresponding ChemLab content exists.

---

## 1. Page-by-page coverage

| Printed page | Textbook section / material | ChemLab implementation | Status |
|---|---|---|---|
| 17–18 | Chapter 2 opener; 8 learning outcomes | `chapter-nctb-ssc-chemistry-2026-002` (+ `-bengali-002`) & topic objectives | **Covered** |
| 19–20 | **2.1 States of Matter (2.1.1 Solids, 2.1.2 Liquids, 2.1.3 Gases)** & **2.2 Kinetic Theory of Particles** (**Fig 2.01**) | `states-of-matter` (`table-2-01-states-comparison`) + `kinetic-theory` + `StatesOfMatterDiagram.jsx` (`Fig 2.01`) | **Covered** |
| 21–23 | **2.3 Diffusion:** Experiments 1 (`KMnO₄`, **Fig 2.02**), 2 (liquid blue, **Fig 2.03**), 3 (`HCl` + `NH₄OH` white `NH₄Cl` smoke, **Fig 2.04**); molar mass order (`H₂, He, N₂, O₂, CO₂`) | `diffusion` (`table-2-02-diffusion-experiments`) + `StatesOfMatterDiagram.jsx` (`Fig 2.04`) | **Covered** |
| 24 | **2.4 Effusion:** Mechanism; LPG cylinder/pipeline soapy-water leak test; molar mass comparison | `effusion` (bilingual explanation + practical applications) | **Covered** |
| 25 | **2.5 Burning of a Candle and the Three States of Wax** (**Fig 2.05**) | `candle-wax` + `StatesOfMatterDiagram.jsx` (`Fig 2.05`) | **Covered** |
| 25–30 | **2.6 Melting and Boiling & Heating/Cooling Curves:** Exp 4 (Urea `133°C` **Fig 2.06**, Wax range **Fig 2.07**, Sulfur `115°C`); Exp 5 (Water `100°C` **Fig 2.08**); Exp 6 (**Fig 2.09** heating curve & **Fig 2.10** cooling curve) | `melting-boiling` (`table-2-03-purity-melting-boiling`) + `heating-cooling-curves` + `StatesOfMatterDiagram.jsx` (`Figs 2.09–2.10`) | **Covered** |
| 31–32 | **2.7 Distillation and Sublimation:** Distillation formula; 6 sublimated substances (`NH₄Cl, C₁₀H₁₆O, C₁₀H₈, CO₂, I₂, AlCl₃`); **Fig 2.11**; Exp 7 (`AlCl₃` sublimation **Fig 2.12**); separation applications | `distillation-sublimation` + `StatesOfMatterDiagram.jsx` (`Figs 2.11–2.12`) | **Covered** |
| 32–34 | **Sample Questions:** 6 MCQs, 2 Creative Questions, 3 Short Answer Questions | `chemistry-data/ssc/questions/` (verify question bank coverage separately) | **Verify in QA** |
