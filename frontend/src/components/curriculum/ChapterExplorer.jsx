import { useState } from 'react'
import { getCurriculumData } from '../../data/curricula/curriculumData'
import { getChemistryKnowledgeByIds } from '../../data/chemistryKnowledge'
import ChapterLesson from './ChapterLesson'
import ChapterTwoExperiments from '../experiments/ChapterTwoExperiments'
import CarbonDioxideExperiment from '../experiments/CarbonDioxideExperiment'
import './ChapterExplorer.css'

const curricula = {
  'nctb-ssc-chemistry-2026-english': getCurriculumData(
    'nctb-ssc-chemistry-2026-english'
  ),
  'nctb-ssc-chemistry-2026-bengali': getCurriculumData(
    'nctb-ssc-chemistry-2026-bengali'
  ),
}

const labels = {
  en: {
    back: '← All chapters',
    subject: 'SSC CHEMISTRY',
    chapter: 'CHAPTER',
    textbook: 'Textbook pages:',
    indexed: 'Textbook indexed',
    inDevelopment: 'In development',
    contentComplete: 'Content available',
    underReview: 'Under review',
    comingSoon: 'Coming soon',
    learn: 'Learn',
    learnDescription: 'Understand concepts and important chemistry topics.',
    openLesson: 'Start lesson',
    experiments: 'Experiments',
    experimentsDescription: 'Explore experiments related to this chapter.',
    openExperiments: 'Explore 7 demonstrations',
    backToChapter: '← Back to chapter',
    experimentRecords: 'experiment records',
    practice: 'Practice',
    practiceDescription: 'Test your understanding with chemistry questions.',
    eyebrow: 'BANGLADESH · NCTB CURRICULUM',
    title: 'SSC Chemistry',
    chapterIntro:
      'Select a chapter to explore its learning materials, experiments and practice activities.',
    page: 'Pages',
    editionLabel: 'Textbook edition',
    englishEdition: '2026 English Version',
    bengaliEdition: '2026 Bengali Version',
  },
  bn: {
    back: '← সব অধ্যায়',
    subject: 'এসএসসি রসায়ন',
    chapter: 'অধ্যায়',
    textbook: 'পাঠ্যবইয়ের পৃষ্ঠা:',
    indexed: 'পাঠ্যবইয়ের তথ্য সংযোজিত',
    inDevelopment: 'উন্নয়নাধীন',
    contentComplete: 'শেখার উপকরণ উপলভ্য',
    underReview: 'পর্যালোচনাধীন',
    comingSoon: 'শীঘ্রই আসছে',
    learn: 'শিখুন',
    learnDescription: 'রসায়নের ধারণা ও গুরুত্বপূর্ণ বিষয়গুলো বুঝুন।',
    openLesson: 'পাঠ শুরু করুন',
    experiments: 'পরীক্ষণ',
    experimentsDescription: 'এই অধ্যায়ের সঙ্গে সম্পর্কিত পরীক্ষণ দেখুন।',
    openExperiments: '৭টি পরীক্ষণ দেখুন',
    backToChapter: '← অধ্যায়ে ফিরে যান',
    experimentRecords: 'টি পরীক্ষণের রেকর্ড',
    practice: 'অনুশীলন',
    practiceDescription: 'রসায়নের প্রশ্নের মাধ্যমে নিজের বোঝাপড়া যাচাই করুন।',
    eyebrow: 'বাংলাদেশ · এনসিটিবি পাঠ্যক্রম',
    title: 'এসএসসি রসায়ন',
    chapterIntro:
      'শেখার উপকরণ, পরীক্ষণ ও অনুশীলন কার্যক্রম দেখতে একটি অধ্যায় নির্বাচন করুন।',
    page: 'পৃষ্ঠা',
    editionLabel: 'পাঠ্যবইয়ের সংস্করণ',
    englishEdition: '২০২৬ ইংরেজি ভার্সন',
    bengaliEdition: '২০২৬ বাংলা ভার্সন',
  },
}

function getChapterStatus(chapter, text) {
  switch (chapter.status) {
    case 'indexed':
      return text.indexed
    case 'in_development':
      return text.inDevelopment
    case 'content_complete':
      return text.contentComplete
    case 'under_review':
      return text.underReview
    default:
      return text.comingSoon
  }
}

function getPageRange(chapter) {
  return `${chapter.textbook_page_start}–${chapter.textbook_page_end}`
}

function ChapterExplorer({ language = 'en' }) {
  const [selectedChapter, setSelectedChapter] = useState(null)
  const [showLesson, setShowLesson] = useState(false)
  const [showExperiments, setShowExperiments] = useState(false)
  const [selectedCurriculumId, setSelectedCurriculumId] = useState(() => {
    const savedEdition = localStorage.getItem('chemlab-ssc-curriculum')

    return curricula[savedEdition]
      ? savedEdition
      : 'nctb-ssc-chemistry-2026-english'
  })

  const text = labels[language] || labels.en
  const curriculum = curricula[selectedCurriculumId]

  const selectedChapterLessons = selectedChapter
    ? getChemistryKnowledgeByIds(selectedChapter.learningContentIds)
    : []

  function handleEditionChange(event) {
    const curriculumId = event.target.value

    setSelectedCurriculumId(curriculumId)
    localStorage.setItem('chemlab-ssc-curriculum', curriculumId)
    setSelectedChapter(null)
    setShowLesson(false)
    setShowExperiments(false)
  }

  if (selectedChapter && showExperiments) {
    return (
      <section className="chapter-explorer">
        <button
          type="button"
          className="chapter-back-button"
          onClick={() => setShowExperiments(false)}
        >
          {text.backToChapter}
        </button>
        {Number(selectedChapter.number) === 2 ? (
          <ChapterTwoExperiments language={language} />
        ) : Number(selectedChapter.number) === 4 ? (
          <CarbonDioxideExperiment language={language} />
        ) : null}
      </section>
    )
  }

  if (selectedChapter && showLesson && selectedChapterLessons.length > 0) {
    return (
      <ChapterLesson
        records={selectedChapterLessons}
        chapter={selectedChapter}
        language={language}
        onBack={() => setShowLesson(false)}
      />
    )
  }

  if (selectedChapter) {
    return (
      <section className="chapter-explorer">
        <button
          className="chapter-back-button"
          onClick={() => {
            setSelectedChapter(null)
            setShowLesson(false)
            setShowExperiments(false)
          }}
        >
          {text.back}
        </button>

        <div className="chapter-detail">
          <p className="eyebrow">
            {text.subject} · {text.chapter} {selectedChapter.number}
          </p>

          <h1>{selectedChapter.title}</h1>

          <p className="chapter-page">
            {text.textbook} {getPageRange(selectedChapter)}
          </p>

          <div className="chapter-detail-status">
            <span>{getChapterStatus(selectedChapter, text)}</span>
          </div>

          <h2>
            {language === 'bn'
              ? 'এই অধ্যায়ে যা যা রয়েছে'
              : 'Explore this chapter'}
          </h2>

          <div className="chapter-learning-options">
            <article className="learning-option">
              <span>📖</span>
              <h3>{text.learn}</h3>
              <p>{text.learnDescription}</p>
              {selectedChapterLessons.length > 0 ? (
                <button
                  type="button"
                  className="lesson-start-button"
                  onClick={() => setShowLesson(true)}
                >
                  {text.openLesson} →
                </button>
              ) : (
                <span className="option-status">{text.comingSoon}</span>
              )}
            </article>

            <article className="learning-option">
              <span>🧪</span>
              <h3>{text.experiments}</h3>
              <p>{text.experimentsDescription}</p>
              {[2, 4].includes(Number(selectedChapter.number)) ? (
                <button
                  type="button"
                  className="lesson-start-button"
                  onClick={() => setShowExperiments(true)}
                >
                  {Number(selectedChapter.number) === 2
                    ? text.openExperiments
                    : (language === 'bn' ? 'পরীক্ষণ দেখুন' : 'Explore experiment')} →
                </button>
              ) : (
                <span className="option-status">
                  {selectedChapter.experiments?.length
                    ? `${selectedChapter.experiments.length} ${text.experimentRecords}`
                    : text.comingSoon}
                </span>
              )}
            </article>

            <article className="learning-option">
              <span>✍️</span>
              <h3>{text.practice}</h3>
              <p>{text.practiceDescription}</p>
              <span className="option-status">{text.comingSoon}</span>
            </article>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="chapter-explorer">
      <header className="chapter-explorer-header">
        <p className="eyebrow">{text.eyebrow}</p>
        <h1>{text.title}</h1>

        <p>
          {language === 'bn' ? 'শ্রেণি' : 'Classes'}{' '}
          {curriculum.class_range} · {curriculum.edition} ·{' '}
          {curriculum.edition_year}
        </p>

        <div className="edition-selector">
          <label htmlFor="textbook-edition">
            {text.editionLabel}
          </label>

          <select
            id="textbook-edition"
            value={selectedCurriculumId}
            onChange={handleEditionChange}
          >
            <option value="nctb-ssc-chemistry-2026-english">
              {text.englishEdition}
            </option>
            <option value="nctb-ssc-chemistry-2026-bengali">
              {text.bengaliEdition}
            </option>
          </select>
        </div>

        <p className="chapter-intro">{text.chapterIntro}</p>
      </header>

      <div className="chapter-grid">
        {curriculum.chapters.map((chapter) => (
          <button
            className="chapter-card"
            key={chapter.number}
            onClick={() => {
              setSelectedChapter(chapter)
              setShowLesson(false)
              setShowExperiments(false)
            }}
          >
            <div className="chapter-card-top">
              <span className="chapter-number">
                {text.chapter} {chapter.number}
              </span>

              <span className="chapter-page-label">
                {text.page} {getPageRange(chapter)}
              </span>
            </div>

            <h2>{chapter.title}</h2>

            <div className="chapter-card-bottom">
              <span>{getChapterStatus(chapter, text)}</span>
              <span className="chapter-arrow">→</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

export default ChapterExplorer
