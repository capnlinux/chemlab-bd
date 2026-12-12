import './PeriodicTrendsDiagram.css'

export default function PeriodicTrendsDiagram({ language = 'en' }) {
  const bn = language === 'bn'

  const trends = [
    {
      title: bn ? 'পারমাণবিক ব্যাসার্ধ' : 'Atomic radius',
      across: bn ? 'পর্যায়ে বাম থেকে ডানে সাধারণত কমে' : 'Generally decreases across a period',
      down: bn ? 'গ্রুপে ওপর থেকে নিচে সাধারণত বাড়ে' : 'Generally increases down a group',
      acrossArrow: '→  Decreases',
      downArrow: '↓  Increases',
      note: bn ? 'পরমাণুর আকারের সাধারণ প্রবণতা' : 'General pattern in atomic size',
    },
    {
      title: bn ? 'প্রথম আয়নীকরণ শক্তি' : 'First ionization energy',
      across: bn ? 'পর্যায়ে বাম থেকে ডানে সাধারণত বাড়ে' : 'Generally increases across a period',
      down: bn ? 'গ্রুপে ওপর থেকে নিচে সাধারণত কমে' : 'Generally decreases down a group',
      acrossArrow: '→  Increases',
      downArrow: '↓  Decreases',
      note: bn ? 'প্রথম ইলেকট্রন অপসারণের জন্য প্রয়োজনীয় শক্তি' : 'Energy required to remove the first electron',
    },
  ]

  return (
    <section className="periodic-trends" aria-label={bn ? 'পর্যায়বৃত্ত ধর্মের প্রবণতা' : 'Periodic property trends'}>
      <h3>{bn ? 'পর্যায়বৃত্ত ধর্মের সাধারণ প্রবণতা' : 'General periodic trends'}</h3>
      <div className="periodic-trends-grid">
        {trends.map((trend) => (
          <article className="periodic-trend-card" key={trend.title}>
            <h4>{trend.title}</h4>
            <p className="periodic-trend-note">{trend.note}</p>
            <div className="periodic-trend-direction">
              <strong>{bn ? 'পর্যায়ে (বাম → ডান)' : 'Across a period (left → right)'}</strong>
              <span>{trend.across}</span>
              <span className="periodic-trend-arrow">{trend.acrossArrow}</span>
            </div>
            <div className="periodic-trend-direction">
              <strong>{bn ? 'গ্রুপে (ওপর ↓ নিচ)' : 'Down a group (top ↓ bottom)'}</strong>
              <span>{trend.down}</span>
              <span className="periodic-trend-arrow">{trend.downArrow}</span>
            </div>
          </article>
        ))}
      </div>
      <p className="periodic-trends-caveat">
        {bn
          ? 'মনে রাখবে: এগুলো সাধারণ প্রবণতা; কিছু মৌলে ব্যতিক্রম দেখা যায়।'
          : 'Remember: these are general trends; exceptions occur for some elements.'}
      </p>
    </section>
  )
}
