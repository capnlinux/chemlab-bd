import { useState } from 'react'
import reaction from '../../data/reactions/silver-chloride.json'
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

function SilverChlorideLab({ onBack }) {
  const [mixed, setMixed] = useState(false)

  function resetExperiment() {
    setMixed(false)
  }

  return (
    <section className="lab-page">
      <button className="back-button" onClick={onBack}>
        ← Back to dashboard
      </button>

      <header className="lab-header">
        <div>
          <p className="eyebrow">SSC CHEMISTRY · CHAPTER 7 · PAGE 155</p>
          <h1>{reaction.title}</h1>
          <h2>{reaction.title_bn}</h2>
        </div>

        <span className="lab-badge">Virtual Experiment</span>
      </header>

      <div className="lab-instructions">
        <strong>Experiment objective</strong>
        <p>
          Observe how two clear solutions form an insoluble solid
          when mixed.
        </p>
      </div>

      <div className="lab-workspace">
        <div className="lab-stage">
          <TestTube
            label={reaction.reactants[0].label}
            formula={reaction.reactants[0].formula}
          />

          <div className="mix-symbol">+</div>

          <TestTube
            label={reaction.reactants[1].label}
            formula={reaction.reactants[1].formula}
          />

          <div className="reaction-arrow">→</div>

          <TestTube
            label="Product"
            formula="AgCl"
            precipitate={mixed}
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
              onClick={resetExperiment}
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
          <p className="equation">{reaction.equation}</p>
          <p className="net-equation">
            Net ionic equation: {reaction.net_ionic_equation}
          </p>
        </article>

        <article className="info-card observation-card">
          <h3>🔍 Observation</h3>

          {mixed ? (
            <>
              <p>{reaction.observation}</p>
              <p className="bangla-text">
                {reaction.observation_bn}
              </p>
            </>
          ) : (
            <p>
              Mix the virtual solutions to observe the reaction.
            </p>
          )}
        </article>

        <article className="info-card">
          <h3>📚 বৈজ্ঞানিক ব্যাখ্যা</h3>
          <p className="bangla-text">
            {reaction.explanation_bn}
          </p>
        </article>
      </div>

      <div className="scientific-note">
        <strong>Scientific note:</strong> {reaction.scientific_note}
      </div>
    </section>
  )
}

export default SilverChlorideLab
