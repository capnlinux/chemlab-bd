export default function WorkedProblems({ problems = [], language = 'en' }) {
  if (!problems?.length) return null
  const bn = language === 'bn'

  return (
    <div className="lesson-worked-problems">
      <h3>{bn ? 'সমাধানসহ উদাহরণ ও অনুশীলন' : 'Worked Examples & Practice'}</h3>
      {problems.map((item, idx) => (
        <article className="lesson-worked-card" key={idx}>
          <div className="lesson-worked-question">
            <span className={`lesson-worked-badge ${
              item.type === 'worked_example'
                ? 'lesson-worked-badge--worked'
                : item.type === 'practice'
                  ? 'lesson-worked-badge--practice'
                  : ''
            }`}>
              {item.type === 'worked_example'
                ? (bn ? 'সমাধানসহ উদাহরণ' : 'Worked example')
                : item.type === 'practice'
                  ? (bn ? 'অনুশীলন' : 'Practice')
                  : (bn ? `সমস্যা ${idx + 1}` : `Problem ${idx + 1}`)}
            </span>
            <strong>{item.problem}</strong>
          </div>
          {item.given && (
            <p className="lesson-worked-meta">
              <strong>{bn ? 'প্রদত্ত তথ্য:' : 'Given:'}</strong> {item.given}
            </p>
          )}
          {item.formula && (
            <p className="lesson-worked-formula">
              <strong>{bn ? 'সূত্র:' : 'Formula:'}</strong> <code>{item.formula}</code>
            </p>
          )}
          <ol className="lesson-worked-steps">
            {(item.steps || []).map((step, sIdx) => (
              <li key={sIdx}>{step}</li>
            ))}
          </ol>
          {item.answer && (
            <p className="lesson-worked-answer">
              <strong>{bn ? 'উত্তর:' : 'Answer:'}</strong> {item.answer}
            </p>
          )}
          {item.explanation && (
            <p className="lesson-worked-note">
              <strong>{bn ? 'ব্যাখ্যা:' : 'Explanation:'}</strong> {item.explanation}
            </p>
          )}
        </article>
      ))}
    </div>
  )
}
