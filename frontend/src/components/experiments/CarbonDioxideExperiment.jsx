import { useState } from 'react'
import experiment from '../../../../chemistry-data/ssc/experiments/experiment-periodic-table-carbon-dioxide-001.json'
import CarbonDioxideApparatus from './CarbonDioxideApparatus'
import './CarbonDioxideExperiment.css'

export default function CarbonDioxideExperiment({ language = 'en' }) {
  const bn = language === 'bn'
  const [stage, setStage] = useState(0)
  const stages = bn
    ? ['স্বচ্ছ চুনপানি', 'চুনপানি ঘোলা', 'অতিরিক্ত CO₂-তে আবার স্বচ্ছ']
    : ['Clear limewater', 'Limewater turns cloudy', 'Clears in excess CO₂']

  const observations = experiment.simulated_observations[bn ? 'bn' : 'en']
  const stageDescriptions = bn
    ? [
        'প্রাথমিক অবস্থায় চুনপানি স্বচ্ছ থাকে।',
        'কার্বন ডাই-অক্সাইডের সঙ্গে বিক্রিয়ায় ক্যালসিয়াম কার্বনেট তৈরি হওয়ায় চুনপানি ঘোলা হয়।',
        'অতিরিক্ত কার্বন ডাই-অক্সাইডে দ্রবণীয় ক্যালসিয়াম হাইড্রোজেনকার্বনেট তৈরি হওয়ায় দ্রবণ আবার স্বচ্ছ হয়।',
      ]
    : [
        'The limewater is initially clear.',
        'Limewater turns cloudy as calcium carbonate forms in the reaction with carbon dioxide.',
        'In excess carbon dioxide, soluble calcium hydrogencarbonate forms and the solution clears again.',
      ]
  const equations = [
    'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂',
    'CO₂ + Ca(OH)₂ → CaCO₃ + H₂O',
    'CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂',
  ]

  return (
    <section className="co2-experiment" aria-labelledby="co2-title">
      <header>
        <p className="eyebrow">
          {bn ? 'অধ্যায় ৪ · ভার্চুয়াল পরীক্ষণ' : 'CHAPTER 4 · VIRTUAL EXPERIMENT'}
        </p>
        <h2 id="co2-title">{bn ? experiment.title_bn : experiment.title_en}</h2>
        <p>{experiment.objective[bn ? 'bn' : 'en']}</p>
      </header>

      <CarbonDioxideApparatus language={language} />

      <div className="co2-model">
        <span>{bn ? 'ধারণাভিত্তিক মডেল' : 'CONCEPTUAL MODEL'}</span>
        <div
          className={`co2-limewater co2-stage-${stage}`}
          role="img"
          aria-label={stages[stage]}
        >
          <div className="co2-liquid" />
          <div className="co2-beaker-mark" />
        </div>
        <h3>{stages[stage]}</h3>
        <div className="co2-stage-controls">
          {stages.map((label, index) => (
            <button
              type="button"
              key={label}
              aria-pressed={stage === index}
              onClick={() => setStage(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <p aria-live="polite">{stageDescriptions[stage]}</p>
        <div className="co2-model-observations">
          <h4>{bn ? 'মডেলের সব পর্যবেক্ষণ' : 'All model observations'}</h4>
          <ul>
            {observations.map((item, index) => (
              <li key={`${index}-${item}`}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="co2-section">
        <h3>{bn ? 'রাসায়নিক সমীকরণ' : 'Chemical equations'}</h3>
        {equations.map((equation) => (
          <p className="co2-equation" key={equation}>{equation}</p>
        ))}
      </div>

      <div className="co2-section">
        <h3>{bn ? 'পাঠ্যবইয়ের পর্যবেক্ষণ' : 'Textbook observations'}</h3>
        <ul>
          {experiment.textbook_observations[bn ? 'bn' : 'en'].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="co2-section">
        <h3>{bn ? 'বৈজ্ঞানিক ব্যাখ্যা' : 'Scientific explanation'}</h3>
        <ul>
          {experiment.explanation[bn ? 'bn' : 'en'].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="co2-notice">
        <strong>{bn ? 'সিমুলেশন ও নিরাপত্তা নোট' : 'Simulation and safety note'}</strong>
        <ul>
          {experiment.simulation_assumptions[bn ? 'bn' : 'en'].map((item) => (
            <li key={item}>{item}</li>
          ))}
          {experiment.safety_notes[bn ? 'bn' : 'en'].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
