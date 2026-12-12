import { useState } from 'react'
import './PracticeSection.css'

function PracticeSection({ practice, language = 'en' }) {
  const isBangla = language === 'bn'
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [revealed, setRevealed] = useState({})

  if (!practice) return null

  const mcqs = practice.mcqs || []
  const shortAnswers = practice.short_answer || []

  const score = mcqs.reduce(
    (total, question) =>
      total + (answers[question.id] === question.correct_option ? 1 : 0),
    0
  )

  function selectAnswer(questionId, optionIndex) {
    setAnswers((current) => ({
      ...current,
      [questionId]: optionIndex,
    }))
  }

  function resetQuiz() {
    setAnswers({})
    setSubmitted(false)
  }

  function toggleAnswer(questionId) {
    setRevealed((current) => ({
      ...current,
      [questionId]: !current[questionId],
    }))
  }

  return (
    <section className="practice-section">
      <div className="practice-heading">
        <span aria-hidden="true">✍️</span>
        <div>
          <h2>{isBangla ? 'নিজে যাচাই করো' : 'Test your understanding'}</h2>
          <p>
            {isBangla
              ? 'প্রশ্নগুলোর উত্তর নির্বাচন করে নিজের বোঝাপড়া যাচাই করো।'
              : 'Choose your answers and check how well you understand this chapter.'}
          </p>
        </div>
      </div>

      {mcqs.length > 0 && (
        <div className="practice-quiz">
          <h3>{isBangla ? 'বহুনির্বাচনি প্রশ্ন' : 'Multiple-choice questions'}</h3>

          {mcqs.map((question, index) => {
            const selected = answers[question.id]
            const isCorrect = selected === question.correct_option

            return (
              <fieldset className="practice-question" key={question.id}>
                <legend>
                  <span className="practice-question-number">{index + 1}.</span>
                  {question.question}
                </legend>

                <div className="practice-options">
                  {question.options.map((option, optionIndex) => {
                    let stateClass = ''

                    if (submitted && optionIndex === question.correct_option) {
                      stateClass = ' practice-option-correct'
                    } else if (
                      submitted &&
                      selected === optionIndex &&
                      !isCorrect
                    ) {
                      stateClass = ' practice-option-incorrect'
                    }

                    return (
                      <label
                        className={`practice-option${stateClass}`}
                        key={optionIndex}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={optionIndex}
                          checked={selected === optionIndex}
                          onChange={() =>
                            selectAnswer(question.id, optionIndex)
                          }
                          disabled={submitted}
                        />
                        <span>{option}</span>
                      </label>
                    )
                  })}
                </div>

                {submitted && (
                  <div
                    className={`practice-feedback ${
                      isCorrect ? 'feedback-correct' : 'feedback-incorrect'
                    }`}
                    role="status"
                  >
                    <strong>
                      {isCorrect
                        ? isBangla
                          ? 'সঠিক উত্তর!'
                          : 'Correct!'
                        : isBangla
                          ? 'সঠিক উত্তরটি চিহ্নিত করা হয়েছে।'
                          : 'The correct answer is highlighted.'}
                    </strong>
                    <p>{question.explanation}</p>
                  </div>
                )}
              </fieldset>
            )
          })}

          {!submitted ? (
            <button
              type="button"
              className="practice-submit-button"
              onClick={() => setSubmitted(true)}
              disabled={Object.keys(answers).length !== mcqs.length}
            >
              {isBangla ? 'উত্তর জমা দাও' : 'Submit answers'}
            </button>
          ) : (
            <div className="practice-result" role="status">
              <h3>
                {isBangla ? 'তোমার ফলাফল' : 'Your result'}
              </h3>
              <p>
                {isBangla
                  ? `${mcqs.length}টির মধ্যে ${score}টি সঠিক উত্তর।`
                  : `${score} out of ${mcqs.length} correct.`}
              </p>
              <button
                type="button"
                className="practice-submit-button"
                onClick={resetQuiz}
              >
                {isBangla ? 'আবার চেষ্টা করো' : 'Try again'}
              </button>
            </div>
          )}
        </div>
      )}

      {shortAnswers.length > 0 && (
        <div className="practice-short-answers">
          <h3>{isBangla ? 'সংক্ষিপ্ত প্রশ্ন' : 'Short-answer questions'}</h3>

          {shortAnswers.map((question, index) => (
            <article className="practice-short-question" key={question.id}>
              <h4>
                {index + 1}. {question.question}
              </h4>

              <button
                type="button"
                className="practice-reveal-button"
                aria-expanded={Boolean(revealed[question.id])}
                onClick={() => toggleAnswer(question.id)}
              >
                {revealed[question.id]
                  ? isBangla
                    ? 'উত্তর লুকাও'
                    : 'Hide model answer'
                  : isBangla
                    ? 'নমুনা উত্তর দেখো'
                    : 'Show model answer'}
              </button>

              {revealed[question.id] && (
                <div className="practice-model-answer">
                  <strong>
                    {isBangla ? 'নমুনা উত্তর' : 'Model answer'}
                  </strong>
                  <p>{question.model_answer}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default PracticeSection
