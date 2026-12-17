import './ExperimentRecords.css'

const sectionLabels = {
  en: {
    objective: 'Objective',
    textbook: 'Textbook observations',
    simulated: 'Virtual simulation observations',
    assumptions: 'Simulation assumptions',
    explanation: 'Scientific explanation',
    notes: 'Scientific notes',
    safety: 'Safety and limitations',
    sources: 'Source references',
    draft: 'Draft record',
  },
  bn: {
    objective: 'উদ্দেশ্য',
    textbook: 'পাঠ্যবইয়ের পর্যবেক্ষণ',
    simulated: 'ভার্চুয়াল সিমুলেশনের পর্যবেক্ষণ',
    assumptions: 'সিমুলেশনের অনুমান',
    explanation: 'বৈজ্ঞানিক ব্যাখ্যা',
    notes: 'বৈজ্ঞানিক তথ্য',
    safety: 'নিরাপত্তা ও সীমাবদ্ধতা',
    sources: 'তথ্যসূত্র',
    draft: 'খসড়া রেকর্ড',
  },
}

function ObservationList({ items }) {
  if (!Array.isArray(items) || items.length === 0) return null

  return (
    <ul>
      {items.map((item, index) => (
        <li key={`${index}-${item}`}>{item}</li>
      ))}
    </ul>
  )
}

function ExperimentRecords({ experiments = [], language = 'en' }) {
  const labels = sectionLabels[language] || sectionLabels.en
  const titleKey = language === 'bn' ? 'title_bn' : 'title_en'
  const languageKey = language === 'bn' ? 'bn' : 'en'

  if (!experiments.length) {
    return (
      <div className="experiment-records-empty">
        {language === 'bn'
          ? 'এই অধ্যায়ের পরীক্ষণ রেকর্ড এখনো যুক্ত করা হয়নি।'
          : 'No experiment records are linked to this chapter yet.'}
      </div>
    )
  }

  return (
    <div className="experiment-records">
      {experiments.map((experiment) => {
        const title = experiment[titleKey] || experiment.title_en

        return (
          <article
            className="experiment-detail"
            key={experiment.experiment_id}
          >
            <header className="experiment-detail-heading">
              <div>
                <p className="experiment-record-id">
                  {experiment.experiment_id}
                </p>
                <h2>{title}</h2>
              </div>

              {experiment.publication_status !== 'published' && (
                <span className="experiment-draft-badge">
                  {labels.draft}
                </span>
              )}
            </header>

            <section className="experiment-purpose">
              <h3>{labels.objective}</h3>
              <p>{experiment.objective?.[languageKey]}</p>
            </section>

            <div className="experiment-observation-comparison">
              <article>
                <h3>{labels.textbook}</h3>
                <ObservationList
                  items={experiment.textbook_observations?.[languageKey]}
                />
              </article>

              <article>
                <h3>{labels.simulated}</h3>
                <ObservationList
                  items={experiment.simulated_observations?.[languageKey]}
                />
              </article>
            </div>

            <div className="experiment-detail-sections">
              {[
                ['assumptions', 'simulation_assumptions'],
                ['explanation', 'explanation'],
                ['notes', 'scientific_notes'],
                ['safety', 'safety_notes'],
              ].map(([labelKey, fieldKey]) => {
                const items = experiment[fieldKey]?.[languageKey]
                if (!items?.length) return null

                return (
                  <details
                    className="experiment-detail-section"
                    key={fieldKey}
                  >
                    <summary>{labels[labelKey]}</summary>
                    <div className="experiment-detail-section-content">
                      <ObservationList items={items} />
                    </div>
                  </details>
                )
              })}

              {experiment.source_references?.length > 0 && (
                <details className="experiment-detail-section">
                  <summary>{labels.sources}</summary>
                  <div className="experiment-detail-section-content">
                    <ul>
                      {experiment.source_references.map((source, index) => {
                        const notes =
                          typeof source.notes === 'object'
                            ? source.notes?.[languageKey]
                            : source.notes

                        return (
                          <li key={`${source.source_id}-${index}`}>
                            <strong>{source.source_id}</strong>
                            {notes ? ` — ${notes}` : ''}
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </details>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default ExperimentRecords
