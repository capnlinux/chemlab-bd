import { useRef, useState } from 'react'
import {
  searchChemistryKnowledge,
  getAllChemistryKnowledge,
} from '../../data/chemistryKnowledge'
import { MENTORS, pickWorldFact, buildGameResponse } from './FloatingTutor'
import './AskChemLab.css'

const learningIcons = ['⚗️', '🧊', '🧪', '⚛️', '🔬', '☢️']

const labels = {
  en: {
    eyebrow: 'YOUR CHEMISTRY LEARNING ASSISTANT',
    title: 'Ask ChemLab',
    description: 'Understand chemistry, one question at a time.',
    welcome: 'What would you like to understand today?',
    welcomeDescription:
      'Ask a chemistry question, solve a numerical problem, or explore a scientific concept.',
    suggestions: [
      'Explain the atomic structure',
      'How does the periodic table work?',
      'Help me balance a chemical equation',
      'Explain chemical bonding',
    ],
    placeholder: 'Ask any chemistry question...',
    attachment: 'Attach an image or PDF',
    send: 'Send',
    attachmentSelected: 'Selected file',
    remove: 'Remove',
    localSearch: 'Local knowledge search',
    overview: 'Explore the six foundational topics',
    overviewDescription: 'Select a topic to explore its explanation.',
    openTopic: 'Explore topic',
    back: 'Back to all topics',
    previous: 'Previous',
    next: 'Next',
    topicProgress: 'Topic',
    draftNotice:
      'Draft supplementary content. This material has not yet been verified or published as official NCTB content.',
    noMatch:
      'No matching learning content was found for this question. The AI tutor is not connected yet, so it cannot generate a new answer.',
    attachmentNotProcessed:
      'The attachment was received by the interface, but its contents have not been read or analysed.',
    inputHint: 'ChemLab BD is designed for SSC chemistry students.',
    sections: {
      definition: 'Definition',
      explanation: 'Explanation',
      examples: 'Examples',
      summary: 'Key takeaway',
    },
  },
  bn: {
    eyebrow: 'আপনার রসায়ন শেখার সহকারী',
    title: 'রসায়ন ল্যাবকে জিজ্ঞাসা করুন',
    description: 'প্রতিটি প্রশ্নের মাধ্যমে রসায়ন বুঝে শিখুন।',
    welcome: 'আজ আপনি কোন বিষয়টি বুঝতে চান?',
    welcomeDescription:
      'রসায়নের প্রশ্ন করুন, গাণিতিক সমস্যা সমাধান করুন অথবা বৈজ্ঞানিক ধারণা জানুন।',
    suggestions: [
      'পরমাণুর গঠন ব্যাখ্যা করুন',
      'পর্যায় সারণি কীভাবে কাজ করে?',
      'রাসায়নিক সমীকরণ সমতা করতে সাহায্য করুন',
      'রাসায়নিক বন্ধন ব্যাখ্যা করুন',
    ],
    placeholder: 'রসায়ন সম্পর্কিত যেকোনো প্রশ্ন করুন...',
    attachment: 'ছবি অথবা PDF সংযুক্ত করুন',
    send: 'পাঠান',
    attachmentSelected: 'নির্বাচিত ফাইল',
    remove: 'সরান',
    localSearch: 'স্থানীয় জ্ঞানভান্ডারে অনুসন্ধান',
    overview: 'রসায়নের ছয়টি মৌলিক বিষয়',
    overviewDescription: 'ব্যাখ্যা দেখতে একটি বিষয় নির্বাচন করুন।',
    openTopic: 'বিষয়টি দেখুন',
    back: 'সব বিষয়ে ফিরে যান',
    previous: 'আগের বিষয়',
    next: 'পরের বিষয়',
    topicProgress: 'বিষয়',
    draftNotice:
      'খসড়া সম্পূরক শিক্ষাসামগ্রী। এই বিষয়বস্তু এখনো যাচাই করা হয়নি বা NCTB-এর আনুষ্ঠানিক শিক্ষাসামগ্রী হিসেবে প্রকাশিত হয়নি।',
    noMatch:
      'এই প্রশ্নের সঙ্গে মেলে এমন কোনো শিক্ষাসামগ্রী পাওয়া যায়নি। AI টিউটর এখনো সংযুক্ত নয়, তাই নতুন উত্তর তৈরি করতে পারছে না।',
    attachmentNotProcessed:
      'ফাইলটি ইন্টারফেসে সংযুক্ত হয়েছে, কিন্তু এর ভেতরের বিষয়বস্তু এখনো পড়া বা বিশ্লেষণ করা হয়নি।',
    inputHint: 'রসায়ন ল্যাব বাংলাদেশের এসএসসি শিক্ষার্থীদের জন্য তৈরি।',
    sections: {
      definition: 'সংজ্ঞা',
      explanation: 'ব্যাখ্যা',
      examples: 'উদাহরণ',
      summary: 'মূল কথা',
    },
  },
}

function getPlainText(value) {
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value)
  }

  if (Array.isArray(value)) {
    return value.map(getPlainText).filter(Boolean).join(' ')
  }

  if (value && typeof value === 'object') {
    return Object.values(value).map(getPlainText).filter(Boolean).join(' ')
  }

  return ''
}

function renderStructuredValue(value, keyPrefix = 'content') {
  if (value === null || value === undefined || value === '') return null

  if (typeof value === 'string' || typeof value === 'number') {
    return <p key={keyPrefix}>{value}</p>
  }

  if (Array.isArray(value)) {
    return (
      <ul key={keyPrefix}>
        {value.map((item, index) => (
          <li key={`${keyPrefix}-${index}`}>
            {renderStructuredValue(item, `${keyPrefix}-${index}`)}
          </li>
        ))}
      </ul>
    )
  }

  if (typeof value === 'object') {
    return (
      <div className="knowledge-structured" key={keyPrefix}>
        {Object.entries(value).map(([key, item]) => (
          <div className="knowledge-structured-item" key={`${keyPrefix}-${key}`}>
            <strong>{key.replaceAll('_', ' ')}</strong>
            {renderStructuredValue(item, `${keyPrefix}-${key}`)}
          </div>
        ))}
      </div>
    )
  }

  return null
}

function KnowledgeAnswer({
  records,
  language,
  text,
  onSelect,
}) {
  const [selectedContentId, setSelectedContentId] = useState(null)

  const selectedIndex = records.findIndex(
    (item) => item.contentId === selectedContentId,
  )

  const selectedRecord =
    selectedIndex >= 0 ? records[selectedIndex] : null

  const selectedContent = selectedRecord
    ? language === 'bn'
      ? selectedRecord.contentBn
      : selectedRecord.contentEn
    : null

  function selectTopic(contentId) {
    setSelectedContentId(contentId)
    onSelect?.()
  }

  function navigateTopic(direction) {
    const nextIndex = selectedIndex + direction

    if (nextIndex < 0 || nextIndex >= records.length) return

    setSelectedContentId(records[nextIndex].contentId)
  }

  return (
    <div className="knowledge-answer">
      <div className="knowledge-answer-heading">
        <span>⚗️</span>
        <strong>{text.localSearch}</strong>
      </div>

      {!selectedRecord ? (
        <>
          <h3>{text.overview}</h3>
          <p className="knowledge-overview-description">
            {text.overviewDescription}
          </p>

          <div className="learning-card-grid">
            {records.map((item, index) => {
              const content =
                language === 'bn' ? item.contentBn : item.contentEn

              const title =
                language === 'bn' ? item.titleBn : item.titleEn

              const preview = getPlainText(content?.definition)

              return (
                <button
                  className="learning-card"
                  type="button"
                  key={item.contentId}
                  onClick={() => selectTopic(item.contentId)}
                >
                  <span className="learning-card-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="learning-card-icon">
                    {learningIcons[index] || '⚗️'}
                  </span>

                  <strong>{title}</strong>

                  <span className="learning-card-preview">
                    {preview.length > 115
                      ? `${preview.slice(0, 115)}…`
                      : preview}
                  </span>

                  <span className="learning-card-action">
                    {text.openTopic} →
                  </span>
                </button>
              )
            })}
          </div>
        </>
      ) : (
        <>
          <button
            type="button"
            className="learning-back-button"
            onClick={() => setSelectedContentId(null)}
          >
            ← {text.back}
          </button>

          <div className="learning-detail-heading">
            <span className="learning-detail-icon">
              {learningIcons[selectedIndex] || '⚗️'}
            </span>

            <div>
              <span className="learning-detail-progress">
                {text.topicProgress} {selectedIndex + 1} / {records.length}
              </span>

              <h3>
                {language === 'bn'
                  ? selectedRecord.titleBn
                  : selectedRecord.titleEn}
              </h3>
            </div>
          </div>

          {['definition', 'explanation', 'examples', 'summary'].map(
            (section) => {
              const value = selectedContent?.[section]

              if (value === undefined || value === null || value === '') {
                return null
              }

              return (
                <section
                  className={`knowledge-answer-section section-${section}`}
                  key={section}
                >
                  <h4>{text.sections[section]}</h4>
                  {renderStructuredValue(value, section)}
                </section>
              )
            },
          )}

          <div className="learning-navigation">
            <button
              type="button"
              onClick={() => navigateTopic(-1)}
              disabled={selectedIndex === 0}
            >
              ← {text.previous}
            </button>

            <button
              type="button"
              onClick={() => navigateTopic(1)}
              disabled={selectedIndex === records.length - 1}
            >
              {text.next} →
            </button>
          </div>
        </>
      )}

      <div className="knowledge-draft-notice">
        <span>ⓘ</span>
        <p>{text.draftNotice}</p>
      </div>
    </div>
  )
}

function AskChemLab({ language = 'en' }) {
  const text = labels[language] || labels.en
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([])
  const [attachment, setAttachment] = useState(null)
  const [mentorId, setMentorId] = useState('niels-bohr')
  const [factIndex, setFactIndex] = useState(0)
  const activeMentor = MENTORS.find((m) => m.id === mentorId) || MENTORS[0]
  const fileInputRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedQuestion = question.trim()

    if (!trimmedQuestion && !attachment) return

    const results = trimmedQuestion
      ? searchChemistryKnowledge(trimmedQuestion)
      : []
    const mentorReply = trimmedQuestion
      ? buildGameResponse(trimmedQuestion, activeMentor, language, messages.length + factIndex)
      : null

    setMessages((previous) => [
      ...previous,
      {
        id: `${Date.now()}-${previous.length}`,
        question: trimmedQuestion,
        fileName: attachment?.name || null,
        results,
        mentorReply,
        mentor: activeMentor,
      },
    ])

    setQuestion('')
    setAttachment(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0]

    if (!file) return

    const isAllowed =
      file.type.startsWith('image/') ||
      file.type === 'application/pdf'

    if (!isAllowed) {
      event.target.value = ''
      return
    }

    setAttachment(file)
  }

  function handleSuggestionClick(suggestion) {
    setQuestion(suggestion)
  }

  return (
    <section className="ask-chem-lab">
      <header className="tutor-heading">
        <div>
          <p className="eyebrow">{text.eyebrow}</p>
          <h1>{text.title}</h1>
          <p className="tutor-description">{text.description}</p>
        </div>

        <div className="tutor-status">
          <span className="status-indicator" />
          <span>{activeMentor.icon} {language === 'bn' ? activeMentor.nameBn : activeMentor.nameEn}</span>
        </div>
      </header>

      <div className="ft-mentors" style={{ borderRadius: '10px', marginBottom: '0.85rem' }}>
        {MENTORS.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`ft-mentor-chip ${m.id === mentorId ? 'active' : ''}`}
            onClick={() => setMentorId(m.id)}
          >
            <span>{m.icon}</span>
            <span>{language === 'bn' ? m.nameBn : m.nameEn}</span>
          </button>
        ))}
      </div>

      <div className="tutor-workspace">
        <div className="tutor-conversation">
          {messages.length === 0 ? (
            <div className="tutor-welcome">
              <div className="tutor-welcome-icon">⚗️</div>

              <h2>{text.welcome}</h2>
              <p>{text.welcomeDescription}</p>

              <div className="tutor-suggestions">
                {text.suggestions.map((suggestion) => (
                  <button
                    type="button"
                    key={suggestion}
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <span>✦</span>
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="tutor-messages" aria-live="polite">
              {messages.map((message) => (
                <article className="tutor-message-group" key={message.id}>
                  <div className="student-message">
                    {message.question && <p>{message.question}</p>}

                    {message.fileName && (
                      <div className="message-attachment">
                        📎 {message.fileName}
                      </div>
                    )}
                  </div>

                  {message.mentorReply && (
                    <div className="ft-msg-bot" style={{ marginBottom: '0.75rem' }}>
                      {message.mentorReply.title && <strong>{message.mentor.icon} {message.mentorReply.title}</strong>}
                      <div><strong>{language === 'bn' ? '🔍 কী ঘটে (What): ' : '🔍 What: '}</strong>{message.mentorReply.what}</div>
                      <div><strong>{language === 'bn' ? '⚡ কেন ও কীভাবে (Why & How): ' : '⚡ Why & How: '}</strong>{message.mentorReply.why}</div>
                      {message.mentorReply.when && (
                        <div><strong>{language === 'bn' ? '🧪 কখন ও উদাহরণ (When & Example): ' : '🧪 When & Example: '}</strong>{message.mentorReply.when}</div>
                      )}
                      <div className="ft-fact-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                        <span>✨ {message.mentorReply.funFact}</span>
                        <button type="button" className="ft-quick-btn" onClick={() => setFactIndex((i) => i + 1)}>{language === 'bn' ? '🎲 নতুন তথ্য' : '🎲 Next Fact'}</button>
                      </div>
                    </div>
                  )}

                  {message.results.length > 0 ? (
                    <KnowledgeAnswer
                      records={getAllChemistryKnowledge()}
                      language={language}
                      text={text}
                    />
                  ) : (
                    <div className="prototype-notice">
                      <span>⚗️</span>
                      <div>
                        <p>{text.noMatch}</p>
                        {message.fileName && (
                          <p>{text.attachmentNotProcessed}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {message.fileName && message.question && (
                    <div className="prototype-notice attachment-notice">
                      <span>📎</span>
                      <p>{text.attachmentNotProcessed}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>

        <form className="tutor-composer" onSubmit={handleSubmit}>
          {attachment && (
            <div className="selected-attachment">
              <span>
                📎 {text.attachmentSelected}: {attachment.name}
              </span>

              <button
                type="button"
                onClick={() => {
                  setAttachment(null)
                  if (fileInputRef.current) {
                    fileInputRef.current.value = ''
                  }
                }}
              >
                {text.remove}
              </button>
            </div>
          )}

          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={text.placeholder}
            rows={3}
            aria-label={text.placeholder}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault()
                handleSubmit(event)
              }
            }}
          />

          <div className="composer-toolbar">
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,application/pdf"
                onChange={handleFileChange}
                hidden
              />

              <button
                className="attachment-button"
                type="button"
                onClick={() => fileInputRef.current?.click()}
              >
                <span>＋</span>
                {text.attachment}
              </button>
            </div>

            <button
              className="send-button"
              type="submit"
              disabled={!question.trim() && !attachment}
            >
              {text.send} <span>↑</span>
            </button>
          </div>
        </form>

        <p className="tutor-input-hint">{text.inputHint}</p>
      </div>
    </section>
  )
}

export default AskChemLab
