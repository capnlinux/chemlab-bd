import { useMemo, useState } from 'react'
import { scientistGuides } from '../../data/scientistGuideRegistry'
import './ScientistGuides.css'

const biographySections = [
  ['early_life', 'Early life', 'প্রাথমিক জীবন'],
  ['education_and_career', 'Education and career', 'শিক্ষা ও কর্মজীবন'],
  ['historical_context', 'Historical context', 'ঐতিহাসিক প্রেক্ষাপট'],
  ['scientific_work', 'Scientific work', 'বৈজ্ঞানিক কাজ'],
  ['later_life_and_legacy', 'Later life and legacy', 'পরবর্তী জীবন ও উত্তরাধিকার'],
]

function localized(value, language) {
  if (typeof value === 'string') return value
  return value?.[language] || ''
}

function formatDate(date, language) {
  if (!date) return ''
  if (date.precision === 'date_range') {
    return `${date.range_start_year}–${date.range_end_year}`
  }
  if (date.year == null) {
    return language === 'bn' ? 'তারিখ অজানা' : 'Date unknown'
  }
  const approximate = date.is_approximate
  const year = String(date.year)
  if (language === 'bn') {
    const banglaYear = year.replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[Number(digit)])
    return `${approximate ? 'প্রায় ' : ''}${banglaYear}`
  }
  return `${approximate ? 'c. ' : ''}${year}`
}

function ScientistGuides({ language = 'en' }) {
  const [selectedId, setSelectedId] = useState(null)
  const [search, setSearch] = useState('')
  const isBangla = language === 'bn'

  const selectedScientist = scientistGuides.find(
    (scientist) => scientist.scientist_id === selectedId,
  )

  const filteredScientists = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    if (!query) return scientistGuides

    return scientistGuides.filter((scientist) => [
      scientist.name_en,
      scientist.name_bn,
      scientist.introduction_en,
      scientist.introduction_bn,
      ...scientist.teaching_specialties.flatMap((specialty) => [
        specialty.title_en,
        specialty.title_bn,
      ]),
    ].some((value) => value?.toLocaleLowerCase().includes(query)))
  }, [search])

  if (selectedScientist) {
    const scientist = selectedScientist
    const birth = formatDate(scientist.birth, language)
    const death = formatDate(scientist.death, language)

    return (
      <section className="scientist-guides">
        <button
          className="scientist-back-button"
          type="button"
          onClick={() => setSelectedId(null)}
        >
          ← {isBangla ? 'সব বিজ্ঞানী' : 'All scientists'}
        </button>

        <header className="scientist-profile-hero">
          <div className="scientist-profile-mark" aria-hidden="true">
            {scientist.name_en?.charAt(0) || 'S'}
          </div>
          <div className="scientist-profile-heading">
            <p className="scientist-eyebrow">
              {isBangla ? 'বিজ্ঞানী পরিচিতি' : 'SCIENTIST PROFILE'}
            </p>
            <h1>{localized(
              { en: scientist.name_en, bn: scientist.name_bn },
              language,
            )}</h1>
            <p className="scientist-introduction">
              {localized({
                en: scientist.introduction_en,
                bn: scientist.introduction_bn,
              }, language)}
            </p>
            {(birth || death) && (
              <p className="scientist-life-dates">
                {birth && `${isBangla ? 'জন্ম' : 'Born'}: ${birth}`}
                {birth && death && ' · '}
                {death && `${isBangla ? 'মৃত্যু' : 'Died'}: ${death}`}
              </p>
            )}
            <span className="scientist-review-status">
              {isBangla ? 'তথ্য পর্যালোচনার অবস্থা' : 'Content review status'}: {' '}
              {scientist.verification_status === 'verified'
                ? (isBangla ? 'যাচাইকৃত' : 'Verified')
                : (isBangla ? 'উৎস শনাক্ত; পর্যালোচনা বাকি' : 'Sources identified; review pending')}
            </span>
          </div>
        </header>

        <section className="scientist-profile-section">
          <h2>{isBangla ? 'জীবনী' : 'Biography'}</h2>
          <div className="scientist-biography-grid">
            {biographySections.map(([key, titleEn, titleBn]) => {
              const text = localized(scientist.biography?.[key], language)
              if (!text) return null
              return (
                <article className="scientist-info-card" key={key}>
                  <h3>{isBangla ? titleBn : titleEn}</h3>
                  <p>{text}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="scientist-profile-section">
          <h2>{isBangla ? 'বৈজ্ঞানিক অবদান' : 'Scientific contributions'}</h2>
          <div className="scientist-detail-grid">
            {scientist.contributions.map((contribution) => (
              <article className="scientist-info-card" key={contribution.contribution_id}>
                <h3>{isBangla ? contribution.title_bn : contribution.title_en}</h3>
                <p>{isBangla ? contribution.description_bn : contribution.description_en}</p>
                {contribution.date?.year != null && (
                  <span className="scientist-card-meta">
                    {formatDate(contribution.date, language)}
                  </span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="scientist-profile-section scientist-significance">
          <h2>{isBangla ? 'রসায়নে গুরুত্ব' : 'Significance in chemistry'}</h2>
          <p>{localized(scientist.chemistry_significance, language)}</p>
        </section>

        <section className="scientist-profile-section">
          <h2>{isBangla ? 'শেখানোর বিশেষ ক্ষেত্র' : 'Teaching specialities'}</h2>
          <div className="scientist-detail-grid">
            {scientist.teaching_specialties.map((specialty) => (
              <article className="scientist-info-card" key={specialty.specialty_id}>
                <span className={`scientist-specialty-role ${specialty.role}`}>
                  {specialty.role === 'primary'
                    ? (isBangla ? 'প্রধান ক্ষেত্র' : 'Primary speciality')
                    : (isBangla ? 'সম্পর্কিত ক্ষেত্র' : 'Related speciality')}
                </span>
                <h3>{isBangla ? specialty.title_bn : specialty.title_en}</h3>
                <p>{isBangla ? specialty.description_bn : specialty.description_en}</p>
              </article>
            ))}
          </div>
        </section>

        {scientist.interesting_facts.length > 0 && (
          <section className="scientist-profile-section">
            <h2>{isBangla ? 'জানার মতো তথ্য' : 'Interesting facts'}</h2>
            <div className="scientist-detail-grid">
              {scientist.interesting_facts.map((fact) => (
                <article className="scientist-fact-card" key={fact.fact_id}>
                  <span aria-hidden="true">✦</span>
                  <p>{isBangla ? fact.fact_bn : fact.fact_en}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="scientist-profile-section scientist-accuracy-note">
          <h2>{isBangla ? 'ঐতিহাসিক নির্ভুলতা' : 'Historical accuracy note'}</h2>
          <p>{localized(scientist.historical_accuracy_notes, language)}</p>
        </section>
      </section>
    )
  }

  return (
    <section className="scientist-guides">
      <header className="scientist-directory-header">
        <p className="scientist-eyebrow">
          {isBangla ? 'বিজ্ঞানীদের কাছ থেকে শিখি' : 'LEARN FROM THE SCIENTISTS'}
        </p>
        <h1>{isBangla ? 'বিজ্ঞানী গাইড' : 'Scientist Guides'}</h1>
        <p>
          {isBangla
            ? 'রসায়নের ইতিহাস, আবিষ্কার ও গুরুত্বপূর্ণ ধারণার সঙ্গে পরিচিত হও।'
            : 'Explore the people, discoveries and ideas that shaped chemistry.'}
        </p>
        <label className="scientist-search">
          <span>{isBangla ? 'বিজ্ঞানী খুঁজুন' : 'Find a scientist'}</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={isBangla ? 'নাম বা বিষয় লিখুন…' : 'Search by name or subject…'}
          />
        </label>
      </header>

      <div className="scientist-directory-summary">
        <strong>{filteredScientists.length}</strong>
        <span>{isBangla ? 'জন বিজ্ঞানী' : 'scientists'}</span>
      </div>

      {filteredScientists.length > 0 ? (
        <div className="scientist-directory-grid">
          {filteredScientists.map((scientist) => (
            <article className="scientist-directory-card" key={scientist.scientist_id}>
              <div className="scientist-card-mark" aria-hidden="true">
                {scientist.name_en?.charAt(0) || 'S'}
              </div>
              <div className="scientist-card-copy">
                <h2>{isBangla ? scientist.name_bn : scientist.name_en}</h2>
                <p className="scientist-card-intro">
                  {isBangla ? scientist.introduction_bn : scientist.introduction_en}
                </p>
                <div className="scientist-card-specialties">
                  {scientist.teaching_specialties.map((specialty) => (
                    <span key={specialty.specialty_id}>
                      {isBangla ? specialty.title_bn : specialty.title_en}
                    </span>
                  ))}
                </div>
              </div>
              <button
                className="scientist-open-button"
                type="button"
                onClick={() => setSelectedId(scientist.scientist_id)}
              >
                {isBangla ? 'প্রোফাইল দেখুন' : 'Explore profile'} →
              </button>
            </article>
          ))}
        </div>
      ) : (
        <p className="scientist-empty-state">
          {isBangla ? 'কোনো বিজ্ঞানী পাওয়া যায়নি।' : 'No scientists match that search.'}
        </p>
      )}
    </section>
  )
}

export default ScientistGuides
