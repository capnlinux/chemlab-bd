import { useState } from 'react'
import { getCurriculumData } from '../../data/curricula/curriculumData'
import { getChemistryKnowledgeByIds } from '../../data/chemistryKnowledge'
import ChapterLesson from './ChapterLesson'
import ChapterTwoExperiments from '../experiments/ChapterTwoExperiments'
import CarbonDioxideExperiment from '../experiments/CarbonDioxideExperiment'
import ExperimentRecords from '../experiments/ExperimentRecords'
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
    experimentsInDevelopment: 'experiment records in development',
    openCarbonDioxideSimulation: 'Explore simulation',
    questionsInDevelopment: 'question records in development',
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
    experimentsInDevelopment: 'টি পরীক্ষণের রেকর্ড উন্নয়নাধীন',
    openCarbonDioxideSimulation: 'সিমুলেশন দেখুন',
    questionsInDevelopment: 'টি প্রশ্নের রেকর্ড উন্নয়নাধীন',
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
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [showExperiments, setShowExperiments] = useState(false)
  const [selectedCurriculumId, setSelectedCurriculumId] = useState(() => {
    const savedEdition = localStorage.getItem('chemlab-ssc-curriculum')

    return curricula[savedEdition]
      ? savedEdition
      : 'nctb-ssc-chemistry-2026-english'
  })

  const text = labels[language] || labels.en
  const curriculum = curricula[selectedCurriculumId]

  const selectedTopicLessons = selectedTopic
    ? getChemistryKnowledgeByIds(selectedTopic.learning_content_ids || [])
    : []

  const chapterNavigableTopics = (selectedChapter?.navigableTopics || [])
    .filter((topic) => (topic.learning_content_ids || []).length > 0)

  const selectedTopicIndex = selectedTopic
    ? chapterNavigableTopics.findIndex(
        (topic) => topic.topic_id === selectedTopic.topic_id
      )
    : -1

  const previousTopic =
    selectedTopicIndex > 0
      ? chapterNavigableTopics[selectedTopicIndex - 1]
      : null

  const nextTopic =
    selectedTopicIndex >= 0
      ? chapterNavigableTopics[selectedTopicIndex + 1] || null
      : null

  function handleEditionChange(event) {
    const curriculumId = event.target.value

    setSelectedCurriculumId(curriculumId)
    localStorage.setItem('chemlab-ssc-curriculum', curriculumId)
    setSelectedChapter(null)
    setSelectedTopic(null)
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
        ) : (
          <ExperimentRecords
            experiments={selectedChapter.publishedExperiments || []}
            language={language}
          />
        )}
      </section>
    )
  }

  if (selectedChapter && selectedTopic && selectedTopicLessons.length > 0) {
    return (
      <ChapterLesson
        key={selectedTopic.topic_id}
        records={selectedTopicLessons}
        chapter={selectedChapter}
        language={language}
        onBack={() => setSelectedTopic(null)}
        onPreviousTopic={
          previousTopic ? () => setSelectedTopic(previousTopic) : null
        }
        onNextTopic={
          nextTopic ? () => setSelectedTopic(nextTopic) : null
        }
      />
    )
  }

  function renderTopic(topic, depth = 0) {
    const isBangla = language === 'bn'
    const title = isBangla ? topic.title_bn : topic.title_en
    const hasContent = (topic.learning_content_ids || []).length > 0

    return (
      <div
        className={`chapter-topic-node${depth > 0 ? ' chapter-topic-node--child' : ''}`}
        key={topic.topic_id}
      >
        <button
          type="button"
          className="chapter-topic-card"
          disabled={!hasContent}
          onClick={() => setSelectedTopic(topic)}
        >
          <div className="chapter-topic-card-copy">
            <span className="chapter-topic-number">
              {topic.topic_number || ''}
            </span>
            <h3>{title}</h3>
            {topic.children?.length > 0 && (
              <span className="chapter-topic-child-count">
                {topic.children.length}{' '}
                {isBangla ? 'টি উপবিষয়' : 'subtopics'}
              </span>
            )}
          </div>
          <span className="chapter-topic-action">
            {hasContent
              ? (isBangla ? 'পড়া শুরু করুন' : 'Open topic') + ' →'
              : text.comingSoon}
          </span>
        </button>

        {topic.children?.length > 0 && (
          <div className="chapter-topic-children">
            {topic.children.map((child) => renderTopic(child, depth + 1))}
          </div>
        )}
      </div>
    )
  }

  if (selectedChapter) {
    return (
      <section className="chapter-explorer">
        <button
          className="chapter-back-button"
          onClick={() => {
            setSelectedChapter(null)
                    setSelectedTopic(null)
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
            {language === 'bn' ? 'এই অধ্যায়ের বিষয়সমূহ' : 'Chapter topics'}
          </h2>

          {selectedChapter.learningTopics?.length > 0 ? (
            <div className="chapter-topic-tree">
              {selectedChapter.learningTopics.map((topic) => renderTopic(topic))}
            </div>
          ) : (
            <p className="option-status">{text.comingSoon}</p>
          )}

          <h2 className="chapter-resources-heading">
            {language === 'bn' ? 'অন্যান্য কার্যক্রম' : 'Other activities'}
          </h2>

          <div className="chapter-learning-options">
            <article className="learning-option">
              <span>🧪</span>
              <h3>{text.experiments}</h3>
              <p>{text.experimentsDescription}</p>
              {[2, 4].includes(Number(selectedChapter.number)) ||
              (selectedChapter.publishedExperimentCount || 0) > 0 ? (
                <button
                  type="button"
                  className="lesson-start-button"
                  onClick={() => setShowExperiments(true)}
                >
                  {Number(selectedChapter.number) === 2
                    ? text.openExperiments
                    : Number(selectedChapter.number) === 4
                      ? text.openCarbonDioxideSimulation
                      : `${selectedChapter.publishedExperimentCount} ${text.experimentRecords}`} →
                </button>
              ) : selectedChapter.experimentCount > 0 ? (
                <span className="option-status">
                  {`${selectedChapter.experimentCount} ${text.experimentsInDevelopment}`}
                </span>
              ) : (
                <span className="option-status">{text.comingSoon}</span>
              )}
            </article>

            <article className="learning-option">
              <span>✍️</span>
              <h3>{text.practice}</h3>
              <p>{text.practiceDescription}</p>
              <span className="option-status">
                {selectedChapter.questionCount > 0
                  ? `${selectedChapter.questionCount} ${text.questionsInDevelopment}`
                  : text.comingSoon}
              </span>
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
                        setSelectedTopic(null)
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
