import { useState } from 'react'
import ElementDetails from '../elements/ElementDetails'
import BohrShellDiagram from '../elements/BohrShellDiagram'
import PeriodicTrendsDiagram from './PeriodicTrendsDiagram'
import ChemicalBondDiagram from './ChemicalBondDiagram'
import StatesOfMatterDiagram from './StatesOfMatterDiagram'
import AtomicAndPeriodicDiagram from './AtomicAndPeriodicDiagram'
import MoleCalculationDiagram from './MoleCalculationDiagram'
import WorkedProblems from './WorkedProblems'
import {
  getElementById,
  profiles,
  getCategoryLabel,
} from '../elements/elementRegistry'
import './ChapterLesson.css'

function ResearchProcess({ items, language }) {
  return (
    <div className="lesson-research-process">
      <h3>
        {language === 'bn'
          ? 'গবেষণা প্রক্রিয়ার প্রধান ধাপ'
          : 'Main stages of the research process'}
      </h3>

      <ol>
        {items.map((item, index) => (
          <li key={index}>
            <span className="research-step-number">{index + 1}</span>
            <span>{item}</span>
          </li>
        ))}
      </ol>

      <p className="lesson-visual-note">
        {language === 'bn'
          ? 'গবেষণার প্রয়োজনে ধাপগুলো পুনরায় করা বা সংশোধন করা যেতে পারে।'
          : 'Researchers may repeat or revise stages when further evidence is needed.'}
      </p>
    </div>
  )
}

function LaboratorySafety({ categories, equipment, symbolNote, language }) {
  const isBangla = language === 'bn'

  const pictogramCodes = {
    explosive: 'GHS01',
    flammable: 'GHS02',
    corrosive: 'GHS05',
    toxic: 'GHS06',
    irritant: 'GHS07',
    'health-hazard': 'GHS08',
    environmental: 'GHS09',
  }

  return (
    <div className="lesson-safety-panel">
      <h3>
        {isBangla ? 'পরীক্ষাগারের সুরক্ষামূলক সরঞ্জাম' : 'Laboratory protective equipment'}
      </h3>

      <div className="lesson-equipment-grid">
        {equipment?.map((item) => (
          <article className="lesson-equipment-card" key={item.id}>
            <h4>{item.name}</h4>
            <p>{item.meaning}</p>
          </article>
        ))}
      </div>

      <h3>
        {isBangla ? 'বিপদসংকেত ও তাদের অর্থ' : 'Hazard symbols and their meanings'}
      </h3>

      <div className="lesson-hazard-grid">
        {categories.map((category) => (
          <article className="lesson-hazard-card" key={category.id}>
            <div
              className={`lesson-hazard-symbol lesson-hazard-symbol-${category.id}`}
              role="img"
              aria-label={category.name}
            >
              {pictogramCodes[category.id] ? (
                <img
                  src={`/hazard-pictograms/${pictogramCodes[category.id]}.gif`}
                  alt=""
                  loading="lazy"
                />
              ) : (
                <span aria-hidden="true">☢</span>
              )}
            </div>
            <h4>{category.name}</h4>
            <p>{category.meaning}</p>
          </article>
        ))}
      </div>

      <p className="lesson-symbol-note">{symbolNote}</p>

      <p className="lesson-safety-note">
        {isBangla
          ? 'মনে রাখবে: বিপদসংকেত সতর্কবার্তা, কোনো পদার্থ নিজে ব্যবহার বা পরীক্ষা করার অনুমতি নয়।'
          : 'Remember: a hazard symbol is a warning, not permission to handle or experiment with a chemical.'}
      </p>
    </div>
  )
}


function FamousChemists({ language }) {
  const isBangla = language === 'bn'

  const scientists = [
    {
      id: 'lavoisier',
      name: 'Antoine Lavoisier',
      nameBn: 'অঁতোয়ান ল্যাভয়সিয়ে',
      dates: '1743–1794',
      contribution: 'Foundations of modern chemistry and conservation of mass.',
      contributionBn: 'আধুনিক রসায়নের ভিত্তি ও ভর সংরক্ষণ সূত্র।',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lavoisier.jpg',
      alt: 'Historical portrait of Antoine Lavoisier',
    },
    {
      id: 'mendeleev',
      name: 'Dmitri Mendeleev',
      nameBn: 'দিমিত্রি মেন্ডেলিভ',
      dates: '1834–1907',
      contribution: 'Developed the periodic law and an influential periodic table.',
      contributionBn: 'পর্যায় সূত্র প্রণয়ন এবং গুরুত্বপূর্ণ পর্যায় সারণি তৈরি।',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dmitri_Mendeleev.jpg',
      alt: 'Historical portrait of Dmitri Mendeleev',
    },
    {
      id: 'curie',
      name: 'Marie Curie',
      nameBn: 'মেরি কুরি',
      dates: '1867–1934',
      contribution: 'Pioneering research on radioactivity; discovered polonium and radium with Pierre Curie.',
      contributionBn: 'তেজস্ক্রিয়তা নিয়ে পথিকৃৎ গবেষণা; পিয়ের কুরির সঙ্গে পোলোনিয়াম ও রেডিয়াম আবিষ্কার।',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Portrait_of_Marie_Curie.jpg',
      alt: 'Historical portrait of Marie Curie',
    },
    {
      id: 'zewail',
      name: 'Ahmed Zewail',
      nameBn: 'আহমেদ জেওয়াইল',
      dates: '1946–2016',
      contribution: 'Pioneered femtochemistry and received the 1999 Nobel Prize in Chemistry.',
      contributionBn: 'ফেমটোকেমিস্ট্রির পথিকৃৎ; ১৯৯৯ সালে রসায়নে নোবেল পুরস্কার লাভ করেন।',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ahmed_Zewail.jpg',
      alt: 'Portrait of Ahmed Zewail',
    },
  ]

  return (
    <section className="lesson-scientists">
      <div className="lesson-scientists-heading">
        <span aria-hidden="true">✦</span>
        <div>
          <h2>{isBangla ? 'বিখ্যাত রসায়নবিদ' : 'Famous Chemists'}</h2>
          <p>
            {isBangla
              ? 'রসায়নের অগ্রযাত্রায় অবদান রাখা কয়েকজন বিজ্ঞানী'
              : 'Scientists whose work helped shape chemistry'}
          </p>
        </div>
      </div>

      <div className="lesson-scientist-grid">
        {scientists.map((scientist) => (
          <article className="lesson-scientist-card" key={scientist.id}>
            <img
              src={scientist.image}
              alt={scientist.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="lesson-scientist-info">
              <h3>{isBangla ? scientist.nameBn : scientist.name}</h3>
              <span className="lesson-scientist-dates">{scientist.dates}</span>
              <p>{isBangla ? scientist.contributionBn : scientist.contribution}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function LessonTables({ tables, language, onElementSelect }) {
  if (!tables?.length) return null

  return (
    <div className="lesson-tables">
      {tables.map((table) => (
        <div className="lesson-table-card" key={table.id}>
          {table.title && <h3>{table.title}</h3>}
          <div className="lesson-table-scroll">
            <table>
              <thead>
                <tr>
                  {table.columns.map((column, index) => (
                    <th key={index} scope="col">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => {
                      const elementRef = table.element_refs?.find(
                        (ref) =>
                          ref.row === rowIndex && ref.column === cellIndex
                      )

                      return (
                        <td key={cellIndex}>
                          {elementRef ? (
                            <button
                              type="button"
                              className="lesson-element-link"
                              onClick={() =>
                                onElementSelect(elementRef.element_id)
                              }
                              aria-label={
                                language === 'bn'
                                  ? `${cell} — মৌলের বিবরণ দেখুন`
                                  : `View element details for ${cell}`
                              }
                            >
                              {cell}
                            </button>
                          ) : cell}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}


function ChapterLesson({
  records = [],
  chapter,
  language = 'en',
  onBack,
  onPreviousTopic,
  onNextTopic,
}) {
  const isBangla = language === 'bn'
  const [selectedUnitId, setSelectedUnitId] = useState(null)
  const [selectedElementId, setSelectedElementId] = useState(null)
  const [showTopicSidebar, setShowTopicSidebar] = useState(true)

  const selectedElement = selectedElementId
    ? getElementById(selectedElementId)
    : null

  const labels = isBangla
    ? {
        back: '← অধ্যায়ে ফিরে যান',
        topics: 'সকল বিষয়',
        objectives: 'এই পাঠ শেষে যা শিখবে',
        keyTerms: 'গুরুত্বপূর্ণ পরিভাষা',
        examples: 'উদাহরণ',
        summary: 'মূল কথা',
        previous: '← আগের অংশ',
        next: 'পরের অংশ →',
        progress: 'অংশ',
        previousTopic: '← আগের বিষয়',
        nextTopic: 'পরের বিষয় →',
        draft: 'এটি সম্পূরক শিক্ষাসামগ্রীর খসড়া। বিষয়বস্তুটি এখনো চূড়ান্তভাবে যাচাই করা হয়নি এবং এটি NCTB-এর আনুষ্ঠানিক শিক্ষাসামগ্রী নয়।',
        hero: 'রসায়নের জগৎ অন্বেষণ করো',
        explore: 'এই অধ্যায়ের বিষয়গুলো',
        open: 'পড়া শুরু করো →',
        showTopics: 'বিষয় তালিকা দেখান',
        hideTopics: 'বিষয় তালিকা লুকান',
        topicList: 'এই অধ্যায়ের বিষয়',
        realLife: 'বাস্তব জীবনে রসায়ন',
        noExamples: 'এই বিষয়ে অতিরিক্ত উদাহরণ এখনো যোগ করা হয়নি।',
      }
    : {
        back: '← Back to chapter',
        topics: 'All topics',
        objectives: 'What you will learn',
        keyTerms: 'Key terms',
        examples: 'Examples',
        summary: 'Key takeaways',
        previous: '← Previous section',
        next: 'Next section →',
        progress: 'Section',
        previousTopic: '← Previous topic',
        nextTopic: 'Next topic →',
        draft: 'This is draft supplementary learning content. It has not yet completed final verification and is not official NCTB material.',
        hero: 'Explore the world of chemistry',
        explore: 'Topics in this chapter',
        open: 'Start learning →',
        showTopics: 'Show topic list',
        hideTopics: 'Hide topic list',
        topicList: 'Topics in this chapter',
        realLife: 'Chemistry in real life',
        noExamples: 'Additional examples for this topic have not been added yet.',
      }

  const units = records.flatMap((record) => {
    const content = isBangla ? record.contentBn : record.contentEn
    const sections = content?.sections || []

    if (sections.length) {
      return sections.map((section, index) => ({
        id: `${record.contentId}-${section.id || index}`,
        title: section.title || section.heading ||
          (isBangla ? record.titleBn : record.titleEn),
        section,
        record,
        content,
      }))
    }

    return [{
      id: record.contentId,
      title: isBangla ? record.titleBn : record.titleEn,
      section: null,
      record,
      content,
    }]
  })

  const selectedIndex = units.findIndex((unit) => unit.id === selectedUnitId)
  const selectedUnit = selectedIndex >= 0 ? units[selectedIndex] : null
  const contextualExamples = selectedUnit
    ? (selectedUnit.section?.examples || selectedUnit.content?.examples || [])
    : []

  function selectUnit(unit) {
    setSelectedUnitId(unit.id)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  function renderSection(section) {
    if (!section) return null

    return (
      <>
        {section.paragraphs?.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        {section.id === 'position-from-electronic-configuration' && (
          <BohrShellDiagram language={language} />
        )}

        {section.id === 'periodic-properties-and-trends' && (
          <PeriodicTrendsDiagram language={language} />
        )}

        <ChemicalBondDiagram sectionId={section.id} language={language} />
        <StatesOfMatterDiagram sectionId={section.id} language={language} />
        <AtomicAndPeriodicDiagram sectionId={section.id} language={language} />
        <MoleCalculationDiagram sectionId={section.id} language={language} />

        <LessonTables
          tables={section.tables}
          language={language}
          onElementSelect={setSelectedElementId}
        />

        <WorkedProblems problems={section.worked_problems} language={language} />

        {section.visual_type !== 'research-process' &&
          section.bullet_points?.length > 0 && (
            <ul>
              {section.bullet_points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          )}

        {section.visual_type === 'research-process' && (
          <ResearchProcess
            items={section.bullet_points || []}
            language={language}
          />
        )}

        {section.visual_type === 'laboratory-safety' && (
          <LaboratorySafety
            categories={section.hazard_categories || []}
            equipment={section.protective_equipment || []}
            symbolNote={section.symbol_note}
            language={language}
          />
        )}

      </>
    )
  }

  return (
    <section className="chapter-lesson">
      <button type="button" className="chapter-back-button" onClick={onBack}>
        {labels.back}
      </button>

      <article className={`chapter-lesson-content${selectedUnit ? " chapter-lesson-content--workspace" : ""}`}>
        <div className="chapter-lesson-hero">
          <img
            src="/illustrations/chemistry-hero.svg"
            alt=""
            aria-hidden="true"
          />
          <div className="chapter-lesson-hero-copy">
            <span>
              {isBangla ? 'অধ্যায়' : 'CHAPTER'} {chapter.number}
            </span>
            <p>{labels.hero}</p>
          </div>
        </div>

        <p className="eyebrow">
          {isBangla ? 'এসএসসি রসায়ন · অধ্যায়' : 'SSC CHEMISTRY · CHAPTER'}{' '}
          {chapter.number}
        </p>

        <h1>{chapter.title}</h1>

        {!selectedUnit ? (
          <>
            {records.some((record) => {
              const content = isBangla ? record.contentBn : record.contentEn
              return content?.learning_objectives?.length
            }) && (
              <section className="chapter-learning-objectives">
                <h2>{labels.objectives}</h2>
                {records.map((record) => {
                  const content = isBangla ? record.contentBn : record.contentEn
                  if (!content?.learning_objectives?.length) return null

                  return (
                    <ul key={record.contentId}>
                      {content.learning_objectives.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  )
                })}
              </section>
            )}

            {records.map((record) => {
              const content = isBangla ? record.contentBn : record.contentEn

              return content?.definition ? (
                <section className="chapter-lesson-intro" key={record.contentId}>
                  <p>{content.definition}</p>
                </section>
              ) : null
            })}

            <h2 className="chapter-topic-list-heading">{labels.explore}</h2>

            <div className="chapter-topic-card-grid">
              {units.map((unit, index) => {
                const preview = unit.section?.paragraphs?.[0] || ''

                return (
                  <button
                    type="button"
                    className="chapter-topic-card"
                    key={unit.id}
                    onClick={() => selectUnit(unit)}
                  >
                    <span className="chapter-topic-card-number">
                      {index + 1}
                    </span>
                    <span className="chapter-topic-card-content">
                      <strong>{unit.title}</strong>
                      {preview && <span>{preview}</span>}
                      <span className="chapter-topic-card-action">
                        {labels.open}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            {records.some((record) => {
              const content = isBangla ? record.contentBn : record.contentEn
              return content?.key_terms?.length || content?.summary
            }) && (
              <details className="chapter-reference-details">
                <summary>
                  {isBangla ? 'অধ্যায়ের সহায়ক তথ্য' : 'Chapter reference'}
                </summary>

                {records.map((record) => {
                  const content = isBangla ? record.contentBn : record.contentEn
                  if (!content) return null

                  return (
                    <div key={record.contentId}>
                      {content.summary && (
                        <>
                          <h3>{labels.summary}</h3>
                          <p>{content.summary}</p>
                        </>
                      )}

                      {content.key_terms?.length > 0 && (
                        <>
                          <h3>{labels.keyTerms}</h3>
                          <dl className="lesson-key-terms">
                            {content.key_terms.map((item, index) => (
                              <div className="lesson-key-term" key={index}>
                                <dt>{typeof item === 'string' ? item : item.term}</dt>
                                {typeof item === 'object' && item.meaning && (
                                  <dd>{item.meaning}</dd>
                                )}
                              </div>
                            ))}
                          </dl>
                        </>
                      )}
                    </div>
                  )
                })}
              </details>
            )}

            {chapter.number === 1 && <FamousChemists language={language} />}
          </>
        ) : (
          <>
            <div className="chapter-lesson-workspace-toolbar">
              <button
                type="button"
                className="chapter-topic-sidebar-toggle"
                aria-expanded={showTopicSidebar}
                aria-controls="chapter-topic-sidebar"
                onClick={() => setShowTopicSidebar((visible) => !visible)}
              >
                {showTopicSidebar ? labels.hideTopics : labels.showTopics}
              </button>
            </div>

            <div className={`chapter-lesson-workspace${showTopicSidebar ? "" : " chapter-lesson-workspace--sidebar-hidden"}`}>
              {showTopicSidebar && (
                <aside
                  className="chapter-lesson-topic-sidebar"
                  id="chapter-topic-sidebar"
                  aria-label={labels.topicList}
                >
                  <h2>{labels.topicList}</h2>
                  <nav>
                    {units.map((unit, index) => (
                      <button
                        type="button"
                        key={unit.id}
                        className={`chapter-lesson-topic-link${unit.id === selectedUnit.id ? " is-active" : ""}`}
                        aria-current={unit.id === selectedUnit.id ? "page" : undefined}
                        onClick={() => selectUnit(unit)}
                      >
                        <span>{index + 1}</span>
                        {unit.title}
                      </button>
                    ))}
                  </nav>
                </aside>
              )}

              <div className="chapter-lesson-main">
                <div className="chapter-topic-progress">
                  {labels.progress} {selectedIndex + 1} / {units.length}
                  <div className="chapter-topic-progress-track">
                    <span
                      style={{
                        width: `${((selectedIndex + 1) / units.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <section className="chapter-lesson-topic">
                  <h2 className="chapter-lesson-topic-title">
                    {selectedUnit.title}
                  </h2>

                  {selectedUnit.section
                    ? renderSection(selectedUnit.section)
                    : (
                      <>
                        {selectedUnit.content?.definition && (
                          <p>{selectedUnit.content.definition}</p>
                        )}
                        {selectedUnit.content?.explanation?.map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                      </>
                    )}
                </section>

                <nav className="chapter-topic-navigation" aria-label="Section navigation">
                  <button
                    type="button"
                    disabled={selectedIndex === 0}
                    onClick={() => selectUnit(units[selectedIndex - 1])}
                  >
                    {labels.previous}
                  </button>

                  <button
                    type="button"
                    disabled={selectedIndex === units.length - 1}
                    onClick={() => selectUnit(units[selectedIndex + 1])}
                  >
                    {labels.next}
                  </button>
                </nav>
              </div>

              <aside className="chapter-lesson-context">
                <h2>{labels.realLife}</h2>
                {contextualExamples.length > 0 ? (
                  contextualExamples.map((item, index) => (
                    <article className="chapter-lesson-context-example" key={index}>
                      <h3>{item.example}</h3>
                      <p>{item.explanation}</p>
                    </article>
                  ))
                ) : (
                  <p className="chapter-lesson-context-empty">{labels.noExamples}</p>
                )}
              </aside>
            </div>
          </>

        )}

        <aside className="chapter-lesson-draft">
          <span>ⓘ</span>
          <p>{labels.draft}</p>
        </aside>
      </article>

      <nav
        className="chapter-topic-navigation chapter-curriculum-topic-navigation"
        aria-label={isBangla ? 'বিষয় নেভিগেশন' : 'Curriculum topic navigation'}
      >
        <button
          type="button"
          disabled={!onPreviousTopic}
          onClick={onPreviousTopic || undefined}
        >
          {labels.previousTopic}
        </button>

        <button
          type="button"
          disabled={!onNextTopic}
          onClick={onNextTopic || undefined}
        >
          {labels.nextTopic}
        </button>
      </nav>

      {selectedElement && (
        <div
          className="lesson-element-explorer-backdrop"
          role="presentation"
          onClick={() => setSelectedElementId(null)}
        >
          <div
            className="lesson-element-explorer-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={
              language === 'bn' ? 'মৌলের বিবরণ' : 'Element details'
            }
            onClick={(event) => event.stopPropagation()}
          >
            <ElementDetails
              element={selectedElement}
              profile={profiles[selectedElement.element_id] || null}
              categoryLabel={getCategoryLabel(
                selectedElement.element_category,
                language
              )}
              onClose={() => setSelectedElementId(null)}
              language={language}
            />
          </div>
        </div>
      )}
    </section>
  )
}

const VISUAL_MAP = { MoleCalculationDiagram, ChemicalBondDiagram, StatesOfMatterDiagram, AtomicAndPeriodicDiagram, PeriodicTrendsDiagram }
function LessonVisual({ visual, language }) {
  if (!visual) return null
  if (visual.type === 'component') {
    const C = VISUAL_MAP[visual.name]
    return C ? <div className="lesson-visual"><C language={language} /></div> : null
  }
  if (visual.type === 'image') return <figure className="lesson-figure"><img src={visual.src} alt={visual.alt||''} loading="lazy" />{visual.caption && <figcaption>{visual.caption}</figcaption>}</figure>
  return null
}

export default ChapterLesson
