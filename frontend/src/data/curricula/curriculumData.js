import englishCurriculum from '../../../../chemistry-data/curricula/nctb/ssc/2026/english-version/curriculum.json'
import bengaliCurriculum from '../../../../chemistry-data/curricula/nctb/ssc/2026/bengali-version/curriculum.json'

import englishIndex from '../../../../chemistry-data/curricula/nctb/ssc/2026/english-version/chapter-index.json'
import bengaliIndex from '../../../../chemistry-data/curricula/nctb/ssc/2026/bengali-version/chapter-index.json'

const curricula = {
  [englishCurriculum.curriculum_id]: {
    curriculum: englishCurriculum,
    index: englishIndex,
  },
  [bengaliCurriculum.curriculum_id]: {
    curriculum: bengaliCurriculum,
    index: bengaliIndex,
  },
}

const chapterRecords = Object.values(
  import.meta.glob('../../../../chemistry-data/ssc/chapters/*.json', {
    eager: true,
    import: 'default',
  })
)

const topicRecords = Object.values(
  import.meta.glob('../../../../chemistry-data/ssc/topics/*.json', {
    eager: true,
    import: 'default',
  })
)

const experimentRecords = Object.values(
  import.meta.glob('../../../../chemistry-data/ssc/experiments/*.json', {
    eager: true,
    import: 'default',
  })
)

const questionRecords = Object.values(
  import.meta.glob('../../../../chemistry-data/ssc/questions/*.json', {
    eager: true,
    import: 'default',
  })
)

const experimentsById = Object.fromEntries(
  experimentRecords.map((experiment) => [
    experiment.experiment_id,
    experiment,
  ])
)

const chaptersById = Object.fromEntries(
  chapterRecords.map((chapter) => [chapter.chapter_id, chapter])
)

const topicsById = Object.fromEntries(
  topicRecords.map((topic) => [topic.topic_id, topic])
)

function getTopicNumber(topic, language) {
  const title =
    language === 'Bengali' ? topic.title_bn : topic.title_en

  const match = title?.match(/^\s*([0-9০-৯]+(?:\.[0-9০-৯]+)*)/)

  return match?.[1] || ''
}

function buildTopicHierarchy(topics, language) {
  // Clone records so imported JSON objects are never mutated.
  const nodes = topics.map((topic) => ({
    ...topic,
    topic_number: getTopicNumber(topic, language),
    children: [],
  }))

  const nodesById = new Map(
    nodes.map((topic) => [topic.topic_id, topic])
  )

  const roots = []

  // Iteration preserves the chapter's explicit topic_ids ordering.
  for (const topic of nodes) {
    const parent = nodesById.get(topic.parent_topic_id)

    if (parent && parent !== topic) {
      parent.children.push(topic)
    } else {
      roots.push(topic)
    }
  }

  return {
    roots,
    ordered: nodes,
  }
}

function getChapterStatus(chapter, topics) {
  if (!topics.length) {
    return chapter?.content_status || 'indexed'
  }

  if (topics.some((topic) => topic.content_status === 'in_development')) {
    return 'in_development'
  }

  if (topics.some((topic) => topic.content_status === 'under_review')) {
    return 'under_review'
  }

  const allPublished = topics.every(
    (topic) =>
      topic.content_status === 'content_complete' &&
      topic.publication_status === 'published'
  )

  if (allPublished) {
    return 'content_complete'
  }

  return chapter?.content_status || 'indexed'
}

export function getCurriculumData(curriculumId) {
  const entry = curricula[curriculumId]

  if (!entry) {
    throw new Error(`Unknown curriculum: ${curriculumId}`)
  }

  const { curriculum, index } = entry

  const chapters = index.chapters.map((indexedChapter) => {
    const chapter = indexedChapter.chapter_id
      ? chaptersById[indexedChapter.chapter_id]
      : null

    // Follow the chapter's explicit curriculum order, as in Chapters 1–5.
    const chapterTopics = (chapter?.topic_ids || [])
      .map((topicId) => topicsById[topicId])
      .filter(Boolean)

    const theoryTopics = chapterTopics.filter(
      (topic) => topic.topic_type !== 'practical'
    )

    const {
      roots: learningTopics,
      ordered: navigableTopics,
    } = buildTopicHierarchy(theoryTopics, curriculum.language)

    const title =
      curriculum.language === 'Bengali'
        ? indexedChapter.title_bn
        : indexedChapter.title_en

    const experimentIds = [
      ...new Set(
        chapterTopics.flatMap((topic) => topic.experiment_ids || [])
      ),
    ]

    // Resolve questions through the current chapter's topic relationships.
    // Each question is counted once, even when it references both editions.
    const chapterTopicIds = new Set(
      chapterTopics.map((topic) => topic.topic_id)
    )

    const questions = questionRecords.filter((question) =>
      (question.topic_ids || []).some((topicId) =>
        chapterTopicIds.has(topicId)
      )
    )

    const publishedQuestions = questions.filter(
      (question) => question.publication_status === 'published'
    )

    const experiments = experimentIds
      .map((experimentId) => experimentsById[experimentId])
      .filter(Boolean)

    const publishedExperiments = experiments.filter(
      (experiment) => experiment.publication_status === 'published'
    )

    return {
      number: indexedChapter.chapter_number,
      chapterId: chapter?.chapter_id || indexedChapter.chapter_id || null,
      title,
      title_en: indexedChapter.title_en,
      title_bn: indexedChapter.title_bn,
      textbook_page_start: indexedChapter.textbook_page_start,
      textbook_page_end: indexedChapter.textbook_page_end,

      topicIds: chapterTopics.map((topic) => topic.topic_id),
      learningTopics,
      navigableTopics,

      learningContentIds: [
        ...new Set(
          theoryTopics.flatMap((topic) => topic.learning_content_ids || [])
        ),
      ],

      status: getChapterStatus(chapter, chapterTopics),

      questions,
      publishedQuestions,
      questionCount: questions.length,
      publishedQuestionCount: publishedQuestions.length,

      experiments,
      publishedExperiments,
      experimentCount: experiments.length,
      publishedExperimentCount: publishedExperiments.length,
    }
  })

  return {
    ...curriculum,
    chapters,
  }
}
