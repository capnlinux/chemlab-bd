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

const chaptersById = Object.fromEntries(
  chapterRecords.map((chapter) => [chapter.chapter_id, chapter])
)

const topicsById = Object.fromEntries(
  topicRecords.map((topic) => [topic.topic_id, topic])
)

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

    const topics = (chapter?.topic_ids || [])
      .map((topicId) => topicsById[topicId])
      .filter(Boolean)

    const title =
      curriculum.language === 'Bengali'
        ? indexedChapter.title_bn
        : indexedChapter.title_en

    return {
      number: indexedChapter.chapter_number,
      chapterId: chapter?.chapter_id || indexedChapter.chapter_id || null,
      title,
      title_en: indexedChapter.title_en,
      title_bn: indexedChapter.title_bn,
      textbook_page_start: indexedChapter.textbook_page_start,
      textbook_page_end: indexedChapter.textbook_page_end,
      topicIds: topics.map((topic) => topic.topic_id),
      learningContentIds: [
        ...new Set(
          topics.flatMap((topic) => topic.learning_content_ids || [])
        ),
      ],
      status: getChapterStatus(chapter, topics),
      experiments: [],
    }
  })

  return {
    ...curriculum,
    chapters,
  }
}
