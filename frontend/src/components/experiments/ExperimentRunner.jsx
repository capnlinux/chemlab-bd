import { Fragment, useState } from 'react'
import './SilverChlorideLab.css'

function TestTube({ label, formula, precipitate = false }) {
  return (
    <div className="tube-container">
      <div className={`test-tube ${precipitate ? 'has-precipitate' : ''}`}>
        <div className="tube-liquid">
          {precipitate && (
            <div className="precipitate-particles">
              {Array.from({ length: 18 }, (_, index) => (
                <span key={index} />
              ))}
            </div>
          )}
        </div>
      </div>
      <strong>{label}</strong>
      <span>{formula}</span>
    </div>
  )
}

function ExperimentRunner({ experiment, onBack }) {
  const [mixed, setMixed] = useState(false)

  const solidProduct = experiment.products?.find(
    (product) => product.state === 'solid'
  )

  const isPrecipitation = experiment.reaction_type === 'precipitation'

  return (
    <section className="lab-page">
      <button className="back-button" onClick={onBack}>
        ← Back to dashboard
      </button>

      <header className="lab-header">
        <div>
          <p className="eyebrow">
            SSC CHEMISTRY · CHAPTER {experiment.chapter} · PAGE {experiment.textbook_page}
          </p>
          <h1>{experiment.title}</h1>
          <h2>{experiment.title_bn}</h2>
        </div>
        <span className="lab-badge">Virtual Experiment</span>
      </header>

      <div className="lab-instructions">
        <strong>Experiment objective</strong>
        <p>
          {experiment.objective ||
            'Observe the chemical changes when the reactants are combined in this virtual experiment.'}
        </p>
      </div>

      <div className="lab-workspace">
        <div className="lab-stage">
          {experiment.reactants.map((reactant, index) => (
            <Fragment key={`${reactant.formula}-${index}`}>
              {index > 0 && <div className="mix-symbol">+</div>}
              <TestTube
                label={reactant.label || reactant.name}
                formula={reactant.formula}
              />
            </Fragment>
          ))}

          <div className="reaction-arrow">→</div>

          <TestTube
            label="Product"
            formula={
              solidProduct?.formula ||
              experiment.products?.[0]?.formula ||
              'Product'
            }
            precipitate={
              mixed && isPrecipitation && Boolean(solidProduct)
            }
          />
        </div>

        <div className="lab-controls">
          {!mixed ? (
            <button
              className="mix-button"
              onClick={() => setMixed(true)}
            >
              Mix solutions
            </button>
          ) : (
            <button
              className="mix-button reset"
              onClick={() => setMixed(false)}
            >
              ↻ Reset experiment
            </button>
          )}
        </div>

        <p className="simulation-hint">
          This is a qualitative educational simulation.
          No real chemical quantities are represented.
        </p>
      </div>

      <div className="lab-information">
        <article className="info-card">
          <h3>⚗️ Chemical equation</h3>
          <p className="equation">{experiment.equation}</p>

          {experiment.net_ionic_equation && (
            <p className="net-equation">
              Net ionic equation: {experiment.net_ionic_equation}
            </p>
          )}
        </article>

        <article className="info-card observation-card">
          <h3>🔍 Observation</h3>

          {mixed ? (
            <>
              <p>{experiment.observation}</p>

              {experiment.observation_bn && (
                <p className="bangla-text">
                  {experiment.observation_bn}
                </p>
              )}
            </>
          ) : (
            <p>
              Run the virtual experiment to observe the chemical change.
            </p>
          )}
        </article>

        {experiment.explanation_bn && (
          <article className="info-card">
            <h3>📚 বৈজ্ঞানিক ব্যাখ্যা</h3>
            <p className="bangla-text">
              {experiment.explanation_bn}
            </p>
          </article>
        )}
      </div>

      {experiment.scientific_note && (
        <div className="scientific-note">
          <strong>Scientific note:</strong>{' '}
          {experiment.scientific_note}
        </div>
      )}
    </section>
  )
}

export default ExperimentRunner
