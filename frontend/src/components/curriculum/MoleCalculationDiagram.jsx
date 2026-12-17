import { MoleHubDiagram, DiluteConcDiagram } from './MoleConceptDiagramsA'
import { LimitingReactantDiagram, PracticalsDiagram } from './MoleConceptDiagramsB'
import {
  PercentageCompositionDiagram,
  EmpiricalFormulaDiagram,
  BalancingEquationDiagram,
  StoichiometryDiagram,
  PercentageYieldDiagram,
} from './MoleConceptDiagramsC'

export default function MoleCalculationDiagram({ sectionId, language = 'en' }) {
  if (!sectionId) return null
  const bn = language === 'bn'

  if (
    sectionId === 'mole-and-molecular-mass' ||
    sectionId === 'mole-and-molecular-mass-bn' ||
    sectionId === 'molar-volume-of-gas' ||
    sectionId === 'mole-and-molecular-formula' ||
    sectionId === 'mole-and-molar-volume'
  ) {
    return <MoleHubDiagram bn={bn} />
  }

  if (sectionId === 'molar-solution-and-molarity') {
    return <DiluteConcDiagram bn={bn} />
  }

  if (
    sectionId === 'percentage-composition' ||
    sectionId === 'percentage-composition-bn'
  ) {
    return <PercentageCompositionDiagram bn={bn} />
  }

  if (
    sectionId === 'empirical-formula' ||
    sectionId === 'empirical-and-molecular-formula' ||
    sectionId === 'empirical-and-molecular-formula-bn'
  ) {
    return <EmpiricalFormulaDiagram bn={bn} />
  }

  if (sectionId === 'balancing-chemical-equations') {
    return <BalancingEquationDiagram bn={bn} />
  }

  if (
    sectionId === 'stoichiometry' ||
    sectionId === 'stoichiometry-bn'
  ) {
    return <StoichiometryDiagram bn={bn} />
  }

  if (
    sectionId === 'limiting-reactant' ||
    sectionId === 'limiting-reactant-bn' ||
    sectionId === 'stoichiometry-and-limiting-reactant'
  ) {
    return <LimitingReactantDiagram bn={bn} />
  }

  if (
    sectionId === 'percentage-yield' ||
    sectionId === 'percentage-yield-bn'
  ) {
    return <PercentageYieldDiagram bn={bn} />
  }

  if (sectionId === 'percentage-yield-and-practicals') {
    return <PracticalsDiagram bn={bn} />
  }

  if (sectionId === 'chapter-6-exercises-and-cq') {
    return (
      <>
        <MoleHubDiagram bn={bn} />
        <LimitingReactantDiagram bn={bn} />
        <PracticalsDiagram bn={bn} />
      </>
    )
  }

  return null
}
