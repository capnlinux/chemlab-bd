import { useState } from 'react'
import experiment from '../../../../chemistry-data/ssc/experiments/experiment-periodic-table-carbon-dioxide-001.json'
import './CanonicalExperimentDetail.css'

export default function CanonicalExperimentDetail({ language = 'en' }) {
  const bn = language === 'bn'
  const [stage, setStage] = useState(0)
  const t = (en, bangla) => bn ? bangla : en
  const field = (key) => experiment[key][bn ? 'bn' : 'en']

  const stages = bn
    ? [
        {
          title: 'কার্বন ডাই-অক্সাইড শনাক্তকরণ',
          description: 'মডেলটি বর্ণহীন কার্বন ডাই-অক্সাইডের উপস্থিতি নির্দেশ করে। এখানে বাস্তবে কোনো গ্যাস উৎপন্ন হয় না।',
          equation: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂',
          state: 'CO₂'
        },
        {
          title: 'চুনপানি ঘোলা হওয়া',
          description: 'কার্বন ডাই-অক্সাইড ও ক্যালসিয়াম হাইড্রোক্সাইডের বিক্রিয়ায় অদ্রবণীয় ক্যালসিয়াম কার্বনেট তৈরি হয়।',
          equation: 'CO₂ + Ca(OH)₂ → CaCO₃ + H₂O',
          state: 'cloudy'
        },
        {
          title: 'অতিরিক্ত CO₂-এর প্রভাব',
          description: 'অতিরিক্ত কার্বন ডাই-অক্সাইডের উপস্থিতিতে দ্রবণীয় ক্যালসিয়াম হাইড্রোজেনকার্বনেট তৈরি হয়; মডেলে স্বচ্ছ অবস্থা ফিরে আসে।',
          equation: 'CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂',
          state: 'clear'
        }
      ]
    : [
        {
          title: 'Identifying carbon dioxide',
          description: 'The model identifies colourless carbon dioxide. No real gas is generated.',
          equation: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂',
          state: 'CO₂'
        },
        {
          title: 'Limewater becomes cloudy',
          description: 'Carbon dioxide reacts with calcium hydroxide to form insoluble calcium carbonate.',
          equation: 'CO₂ + Ca(OH)₂ → CaCO₃ + H₂O',
          state: 'cloudy'
        },
        {
          title: 'Effect of excess carbon dioxide',
          description: 'With excess carbon dioxide, soluble calcium hydrogencarbonate forms; the model returns to a clear state.',
          equation: 'CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂',
          state: 'clear'
        }
      ]

  const renderList = (items) => (
    <ul>
      {items.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
  )

  return (
    <main className="canonical-experiment">
      <header className="canonical-experiment-header">
        <p className="eyebrow">
          {t('CHAPTER 4 · VIRTUAL EXPERIMENT', 'অধ্যায় ৪ · ভার্চুয়াল পরীক্ষণ')}
        </p>
        <h1>{bn ? experiment.title_bn : experiment.title_en}</h1>
        <p>{field('objective')}</p>
        <span className="canonical-draft-status">
          {t('Educational simulation · Draft', 'শিক্ষামূলক সিমুলেশন · খসড়া')}
        </span>
      </header>

      <section className="canonical-model" aria-labelledby="co2-model-title">
        <h2 id="co2-model-title">
          {t('Conceptual simulation', 'ধারণাভিত্তিক সিমুলেশন')}
        </h2>
        <p className="canonical-model-disclaimer">
          {t(
            'Model output only — this is not a real experiment or measured laboratory result.',
            'এটি শুধু মডেলের ফল—বাস্তব পরীক্ষা বা পরীক্ষাগারে পরিমাপ করা ফল নয়।'
          )}
        </p>

        <div className={`canonical-indicator canonical-indicator-${stages[stage].state}`}>
          {stages[stage].state === 'cloudy'
            ? <span className="indicator-cloudy">{t('Cloudy indicator', 'ঘোলা নির্দেশক')}</span>
            : stages[stage].state === 'clear'
              ? <span className="indicator-clear">{t('Clear indicator', 'স্বচ্ছ নির্দেশক')}</span>
              : <span className="indicator-gas">CO₂</span>}
        </div>

        <h3>{stages[stage].title}</h3>
        <p>{stages[stage].description}</p>
        <p className="canonical-equation">{stages[stage].equation}</p>

        <div className="canonical-stage-controls">
          <button type="button" onClick={() => setStage(s => Math.max(0, s - 1))}
            disabled={stage === 0}>
            {t('Previous', 'আগের ধাপ')}
          </button>
          <span aria-live="polite">{stage + 1} / 3</span>
          <button type="button" onClick={() => setStage(s => Math.min(2, s + 1))}
            disabled={stage === 2}>
            {t('Next', 'পরের ধাপ')}
          </button>
          <button type="button" onClick={() => setStage(0)}>
            {t('Reset', 'আবার শুরু')}
          </button>
        </div>
      </section>

      <section className="canonical-content-section">
        <h2>{t('Textbook observations', 'পাঠ্যবইয়ের পর্যবেক্ষণ')}</h2>
        {renderList(field('textbook_observations'))}
      </section>

      <section className="canonical-content-section">
        <h2>{t('Simulated observations', 'সিমুলেশনের পর্যবেক্ষণ')}</h2>
        {renderList(field('simulated_observations'))}
      </section>

      <section className="canonical-content-section">
        <h2>{t('Scientific explanation', 'বৈজ্ঞানিক ব্যাখ্যা')}</h2>
        {renderList(field('explanation'))}
      </section>

      <section className="canonical-content-section">
        <h2>{t('Model assumptions', 'মডেলের সীমাবদ্ধতা')}</h2>
        {renderList(field('simulation_assumptions'))}
      </section>

      <section className="canonical-content-section">
        <h2>{t('Scientific notes', 'বৈজ্ঞানিক নোট')}</h2>
        {renderList(field('scientific_notes'))}
      </section>

      <aside className="canonical-safety">
        <h2>{t('Safety notice', 'নিরাপত্তা নির্দেশনা')}</h2>
        {renderList(field('safety_notes'))}
      </aside>
    </main>
  )
}
