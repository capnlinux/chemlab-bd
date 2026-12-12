# Chapter 5 — Chemical Bond
## NCTB SSC Chemistry 2026 Textbook Coverage Matrix

**Scope:** English and Bengali editions (2026 revised curriculum)  
**Printed textbook pages:** 82–108  
**Status:** Learning content, reference tables, and React SVG diagrams (Figures 5.01–5.15) implemented and validated; original practice question bank pending.

### Status definitions

- **Covered:** Existing ChemLab content and visuals adequately teach the source material in both English and Bengali.
- **Partial:** Some material exists, but important details or representations are missing.
- **Missing:** No corresponding ChemLab content exists.

---

## 1. Page-by-page coverage

| Printed page | Textbook section / material | ChemLab implementation | Status |
|---|---|---|---|
| 82–83 | Chapter 5 opener; definition of chemical bond; 12 learning outcomes | `chapter-nctb-ssc-chemistry-2026-005` (+ `-bengali-005`) & 13 topic records | **Covered** |
| 84–85 | **5.1 Valence Electrons:** Definition; K & O examples; **Fig 5.01**; **Table 5.01** (N, F, P, Cl, Ca); Student Activity | `content-chemical-bond-valence-electrons-001.json` + `ChemicalBondDiagram.jsx` (`Fig 5.01a/b`) | **Covered** |
| 85–86 | **5.2 Valency:** Definition (H, Cl, 2×O); Variable & Latent valency (`FeCl₂`, `FeCl₃`); **Table 5.02**; **Table 5.03** (22 rows) | `content-chemical-bond-valency-001.json` (includes `Table 5.02`, `Table 5.03`, O-rule & latent valency) | **Covered** |
| 87 | **5.3 Radicals & Their Valencies:** Definition; charge vs. signless valency (`NH₄⁺`); **Table 5.04** (11 radicals) | `content-chemical-bond-radicals-valencies-001.json` (includes complete `Table 5.04`) | **Covered** |
| 87–89 | **5.4 Chemical Formula of Compounds:** Definition; Rules (a), (b), and (c) with 11 textbook examples | `content-chemical-bond-chemical-formulae-001.json` (structured rules a–c + reference table) | **Covered** |
| 89–90 | **5.5 Molecular & Structural Formula:** Definitions; structural bond-line formulas for **Propane (`C₃H₈`)**, **Water (`H₂O`)**, and **Methane (`CH₄`)** | `content-chemical-bond-molecular-structural-formulae-001.json` + `ChemicalBondDiagram.jsx` | **Covered** |
| 90–91 | **5.6 Octet and Duet Rules:** Octet rule (`CH₄`); **Fig 5.02**; Duet rule (`BeCl₂`, `BF₃`, `CH₄`, `Cl`, `F`, `H`; elements 1–20) | `content-chemical-bond-octet-duet-rules-001.json` + `ChemicalBondDiagram.jsx` (`Fig 5.02`) | **Covered** |
| 91 | **5.7 Inert Gases and their Stability:** Orbital configs of He, Ne, Ar, Kr, Xe, Rn; `1s²` duet vs. `ns²np⁶` octet | `content-chemical-bond-inert-gas-stability-001.json` (complete Group-18 orbital table) | **Covered** |
| 92 | **5.8 Chemical Bonds and Causes of Formation:** Definition; `H₂` and `HCl` examples; tendency to attain inert gas stability | `content-chemical-bond-chemical-bond-formation-001.json` | **Covered** |
| 92–94 | **5.9 Cations and Anions:** Definitions; periodic trend; **Fig 5.03** (`Li⁺`), **Fig 5.04** (`Na⁺`), **Fig 5.05** (`Cl⁻`) | `content-chemical-bond-cations-anions-001.json` + `ChemicalBondDiagram.jsx` (`Figs 5.03–5.05`) | **Covered** |
| 94–97 | **5.10 Ionic Bond or Electrovalent Bond:** Electrostatic/Coulomb force; **Fig 5.06** (`NaCl`), **Fig 5.07** (`MgO`); `NaH` & `CaO`; Group 13 `Al` exception | `content-chemical-bond-ionic-bond-001.json` + `ChemicalBondDiagram.jsx` (`Figs 5.06–5.07`) | **Covered** |
| 97–100 | **5.11 Covalent Bond:** Electron sharing; dot/cross notation; **Fig 5.08** (`H₂`), **Fig 5.09** (`O₂`), **Fig 5.10** (`H₂O` + 2 lone pairs); O vs. Na; Van der Waals force | `content-chemical-bond-covalent-bond-001.json` + `ChemicalBondDiagram.jsx` (`Figs 5.08–5.10`) | **Covered** |
| 100–103 | **5.12 Characteristics of Ionic & Covalent Compounds:** (a) Melting/boiling point; (b) Solubility & polarity (**Fig 5.11**); (c) Conductivity (**Fig 5.12**) & Crystals (**Fig 5.13**) | `content-chemical-bond-ionic-covalent-properties-001.json` + `ChemicalBondDiagram.jsx` (`Figs 5.11–5.13`) | **Covered** |
| 104–106 | **5.13 Metallic Bond:** Atomic core & delocalized electrons (**Fig 5.14**); Electrical (**Fig 5.15**) & thermal conductivity; Individual Task | `content-chemical-bond-metallic-bond-001.json` + `ChemicalBondDiagram.jsx` (`Figs 5.14–5.15`) | **Covered** |
| 106–108 | **Sample Questions:** 6 MCQs (including diagram stem on p. 107), 2 Creative Questions, 3 Short Answer Questions | `chemistry-data/ssc/questions/` (pending question bank batch) | **Missing** |

---

## 2. Figures and tables status

- **Figures 5.01–5.15 + Structural Formulas:** **Covered** via `frontend/src/components/curriculum/ChemicalBondDiagram.jsx` (original bilingual SVG diagrams).
- **Tables 5.01–5.04 + Derived Reference Tables:** **Covered** inside `content-chemical-bond-*-001.json` and rendered via `<LessonTables />`.
