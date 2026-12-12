import '../curriculum/ChapterLesson.css'

const labels = {
  en: {
    purpose: 'Purpose',
    principle: 'Scientific principle',
    apparatus: 'Apparatus and their purposes',
    method: 'Demonstration method',
    observation: 'Observation',
    explanation: 'Scientific explanation',
    conclusion: 'Conclusion',
    safety: 'Safety information',
    simulation: 'Interactive virtual simulation',
    comparison: 'Comparison',
    draft: 'Content under review',
  },
  bn: {
    purpose: 'উদ্দেশ্য',
    principle: 'বৈজ্ঞানিক নীতি',
    apparatus: 'যন্ত্রপাতি ও তাদের ব্যবহার',
    method: 'প্রদর্শনের পদ্ধতি',
    observation: 'পর্যবেক্ষণ',
    explanation: 'বৈজ্ঞানিক ব্যাখ্যা',
    conclusion: 'সিদ্ধান্ত',
    safety: 'নিরাপত্তা তথ্য',
    simulation: 'ইন্টারঅ্যাকটিভ ভার্চুয়াল সিমুলেশন',
    comparison: 'তুলনা',
    draft: 'তথ্য যাচাইাধীন',
  },
}

function DetailSection({ title, children, open = false }) {
  return (
    <details className="experiment-detail-section" open={open}>
      <summary>{title}</summary>
      <div className="experiment-detail-section-content">{children}</div>
    </details>
  )
}

function TextList({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={`${index}-${item}`}>{item}</li>
      ))}
    </ul>
  )
}

export default function ExperimentDetail({
  experiment,
  language = 'en',
  children,
}) {
  const isBangla = language === 'bn'
  const content = isBangla ? experiment.content_bn : experiment.content_en
  const title = isBangla ? experiment.title_bn : experiment.title_en
  const text = isBangla ? labels.bn : labels.en
  const comparison = content.observation?.comparison ?? []

  return (
    <article className="experiment-detail">
      <header className="experiment-detail-heading">
        <div>
          <p className="eyebrow">
            {isBangla ? `পরীক্ষণ ${experiment.sequence}` : `EXPERIMENT ${experiment.sequence}`}
          </p>
          <h3>{title}</h3>
        </div>
        {experiment.publication_status === 'draft' && (
          <span className="experiment-draft-badge">{text.draft}</span>
        )}
      </header>

      <section className="experiment-purpose">
        <h4>{text.purpose}</h4>
        <p>{content.purpose}</p>
      </section>

      {children && (
        <section className="experiment-detail-simulation">
          <h4>{text.simulation}</h4>
          {children}
        </section>
      )}

      <div className="experiment-detail-sections">
        <DetailSection title={text.principle} open>
          <TextList items={content.scientific_principle} />
        </DetailSection>

        <DetailSection title={text.apparatus}>
          <div className="experiment-apparatus-list">
            {content.apparatus.map((item, index) => (
              <article key={`${index}-${item.name}`}>
                <h5>{item.name}</h5>
                <p>{item.purpose}</p>
              </article>
            ))}
          </div>
        </DetailSection>

        <DetailSection title={text.method}>
          <ol>
            {content.method.map((step, index) => (
              <li key={`${index}-${step}`}>{step}</li>
            ))}
          </ol>
        </DetailSection>

        <DetailSection title={text.observation}>
          <p>{content.observation.description}</p>

          {comparison.length > 0 && (
            <>
              <h5>{text.comparison}</h5>
              <div className="experiment-observation-comparison">
                {comparison.map((item, index) => (
                  <article key={`${index}-${item.condition}`}>
                    <h5>{item.condition}</h5>
                    <p>{item.result}</p>
                  </article>
                ))}
              </div>
            </>
          )}
        </DetailSection>

        <DetailSection title={text.explanation}>
          <TextList items={content.scientific_explanation} />
        </DetailSection>

        <DetailSection title={text.conclusion}>
          <p>{content.conclusion}</p>
        </DetailSection>

        <DetailSection title={text.safety}>
          <TextList items={content.safety} />
        </DetailSection>
      </div>
    </article>
  )
}
