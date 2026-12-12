const topicRecords = Object.values(
  import.meta.glob('../../../chemistry-data/ssc/topics/*.json', {
    eager: true,
    import: 'default',
  })
)

const conceptRecords = Object.values(
  import.meta.glob('../../../chemistry-data/ssc/concepts/*.json', {
    eager: true,
    import: 'default',
  })
)

const contentRecords = Object.values(
  import.meta.glob('../../../chemistry-data/ssc/learning-content/*.json', {
    eager: true,
    import: 'default',
  })
)

const conceptsById = Object.fromEntries(
  conceptRecords.map((concept) => [concept.concept_id, concept])
)

const topicsByContentId = new Map()

for (const topic of topicRecords) {
  for (const contentId of topic.learning_content_ids || []) {
    const linkedTopics = topicsByContentId.get(contentId) || []
    linkedTopics.push(topic)
    topicsByContentId.set(contentId, linkedTopics)
  }
}

function normalizeText(value) {
  return String(value ?? '')
    .toLocaleLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

function getSearchableText(content) {
  const sections = []

  function collect(value) {
    if (typeof value === 'string') {
      sections.push(value)
      return
    }

    if (Array.isArray(value)) {
      value.forEach(collect)
      return
    }

    if (value && typeof value === 'object') {
      Object.values(value).forEach(collect)
    }
  }

  collect(content)
  return normalizeText(sections.join(' '))
}

const knowledgeRecords = contentRecords.map((content) => {
  const topics = topicsByContentId.get(content.content_id) || []
  const concept = conceptsById[topics[0]?.concept_id] || null

  const titles = topics.flatMap((topic) => [
    topic.title_en,
    topic.title_bn,
  ])

  const searchableText = getSearchableText({
    titles,
    objectives: topics.map((topic) => topic.learning_objectives),
    concept,
    content,
  })

  return {
    contentId: content.content_id,
    contentType: content.content_type,
    titleEn: content.title_en,
    titleBn: content.title_bn,
    contentEn: content.content_en,
    contentBn: content.content_bn,
    concept,
    topics,
    publicationStatus: content.publication_status,
    verificationStatus: content.verification_status,
    sourceReferences: content.source_references || [],
    searchableText,
  }
})

function scoreRecord(record, queryTerms) {
  const titleText = normalizeText([
    record.titleEn,
    record.titleBn,
    ...record.topics.flatMap((topic) => [
      topic.title_en,
      topic.title_bn,
    ]),
  ].join(' '))

  const conceptText = getSearchableText(record.concept)
  const fullText = record.searchableText

  return queryTerms.reduce((score, term) => {
    if (titleText.includes(term)) score += 8
    else if (conceptText.includes(term)) score += 5
    else if (fullText.includes(term)) score += 2

    return score
  }, 0)
}

export function searchChemistryKnowledge(query, options = {}) {
  const normalizedQuery = normalizeText(query)

  if (!normalizedQuery) return []

  const queryTerms = [...new Set(normalizedQuery.split(/\s+/))]
  const minScore = options.minScore ?? 1
  const limit = options.limit ?? 5

  return knowledgeRecords
    .map((record) => ({
      ...record,
      score: scoreRecord(record, queryTerms),
    }))
    .filter((record) => record.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}

export function getChemistryKnowledgeStats() {
  return {
    topics: topicRecords.length,
    concepts: conceptRecords.length,
    learningContents: contentRecords.length,
  }
}

const learningPathOrder = [
  'content-chemistry-fundamentals-001',
  'content-matter-classification-001',
  'content-elements-compounds-mixtures-001',
  'content-atoms-molecules-ions-001',
  'content-atomic-structure-subatomic-particles-001',
  'content-isotopes-atomic-mass-001',
]

export function getChemistryKnowledgeByIds(contentIds = []) {
  const recordsById = new Map(
    knowledgeRecords.map((record) => [record.contentId, record])
  )

  return contentIds
    .map((contentId) => recordsById.get(contentId))
    .filter(Boolean)
}

export function getAllChemistryKnowledge() {
  return getChemistryKnowledgeByIds(learningPathOrder)
}
