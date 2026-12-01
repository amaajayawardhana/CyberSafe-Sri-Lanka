// Explainable "what to learn next" guidance, shown with the completion certificate.
//
// Rules (all proposals, to be reviewed and pilot tested like the adaptive routing thresholds):
//  1. Stage accuracy = correct answers / questions answered (at least MIN_COVERAGE, so a very short early finish
//     cannot look perfect), using the learner's best attempt per stage.
//  2. Topic mastery = mean of the Level 1 and Level 2 stage accuracies; a stage never attempted counts as 0.
//  3. Topic status: >= 85% strong, 60-84% developing, < 60% priority, no attempts "notStarted".
//  4. Focus topics = the up-to-three lowest-mastery topics that are not strong. Ties keep the topic order.
//  5. Weak concepts per topic = concepts missed across all attempts, ranked by share missed, then by count.
//  6. Actions are chosen from the learner's own results (route taken, skipped questions, lab practice).
//  7. Overall tier from the mean topic mastery: >= 85 champion, 60-84 confident, otherwise building.

export const STRONG_AT = 85
export const DEVELOPING_AT = 60
import { SUPPORT_ROUTE_MAX } from '@/lib/adaptive-engine' // same boundary as the adaptive router: 0-10 of 15 gets support
export { SUPPORT_ROUTE_MAX }
export const MIN_COVERAGE = 10

export type ConceptSignal = { concept: string; incorrect: number; attempted: number }
export type GuidanceRecord = { topic: string; kind: string; level: 1 | 2; correct: number; total: number; answered?: number; failedQuestion?: string; concepts?: ConceptSignal[] }
export type GuidanceLab = { topic: string; score: number }

export type TopicStatusKey = 'strong' | 'developing' | 'priority' | 'notStarted'
export type ActionKey = 'start-topic' | 'finish-level2' | 'review-concepts' | 'rewatch-support' | 'retake-level' | 'answer-all' | 'lab-practice' | 'maintain'
export type NextStepKey = 'weekly-lab' | 'scam-checker' | 'retake-priority' | 'stay-updated'
export type TierKey = 'champion' | 'confident' | 'building'

export type TopicGuidance = {
  topic: string
  mastery: number
  status: TopicStatusKey
  level1: number | null // best stage accuracy 0-100
  level2: number | null
  concepts: ConceptSignal[]
  actions: ActionKey[]
  labAccuracy: number | null
  labAttempts: number
}

export type Guidance = {
  overall: number
  tier: TierKey
  strengths: string[]
  focus: TopicGuidance[]
  topics: TopicGuidance[]
  nextSteps: NextStepKey[]
}

const answeredOf = (record: GuidanceRecord) => record.answered ?? record.total
const accuracy = (record: GuidanceRecord) => record.correct / Math.max(MIN_COVERAGE, answeredOf(record))
const routeRatio = (record: GuidanceRecord) => record.correct / Math.max(1, answeredOf(record))

export function buildGuidance(
  topics: string[],
  records: GuidanceRecord[],
  labs: GuidanceLab[],
  conceptOfQuestion?: (id: string) => string | undefined,
): Guidance {
  const perTopic: TopicGuidance[] = topics.map((topic) => {
    const attempts = records.filter((record) => record.topic === topic && record.kind === 'attempt' && record.total === 15)
    const stage = (level: 1 | 2) => attempts.filter((record) => record.level === level)
    const best = (level: 1 | 2) => stage(level).reduce<GuidanceRecord | null>((top, record) => (top === null || accuracy(record) > accuracy(top) ? record : top), null)
    const b1 = best(1), b2 = best(2)
    const level1 = b1 ? Math.round(accuracy(b1) * 100) : null
    const level2 = b2 ? Math.round(accuracy(b2) * 100) : null
    const mastery = Math.round(((level1 ?? 0) + (level2 ?? 0)) / 2)
    const status: TopicStatusKey = attempts.length === 0 ? 'notStarted' : mastery >= STRONG_AT ? 'strong' : mastery >= DEVELOPING_AT ? 'developing' : 'priority'

    // Concepts missed, summed over every attempt (older records fall back to their one remembered wrong question).
    const tally = new Map<string, ConceptSignal>()
    for (const record of attempts) {
      const signals = record.concepts?.length ? record.concepts : (() => { const concept = record.failedQuestion ? conceptOfQuestion?.(record.failedQuestion) : undefined; return concept ? [{ concept, incorrect: 1, attempted: 1 }] : [] })()
      for (const signal of signals) {
        const current = tally.get(signal.concept) ?? { concept: signal.concept, incorrect: 0, attempted: 0 }
        current.incorrect += signal.incorrect
        current.attempted += signal.attempted
        tally.set(signal.concept, current)
      }
    }
    const concepts = [...tally.values()].filter((signal) => signal.incorrect > 0).sort((a, b) => (b.incorrect / b.attempted) - (a.incorrect / a.attempted) || b.incorrect - a.incorrect).slice(0, 3)

    const topicLabs = labs.filter((lab) => lab.topic === topic)
    const labAccuracy = topicLabs.length ? Math.round((topicLabs.filter((lab) => lab.score === 100).length / topicLabs.length) * 100) : null

    const lastLevel1 = [...stage(1)].pop()
    const tookSupportRoute = lastLevel1 ? routeRatio(lastLevel1) <= SUPPORT_ROUTE_MAX : false
    const skippedQuestions = [b1, b2].some((record) => record !== null && answeredOf(record) < record.total)

    const actions: ActionKey[] = []
    if (status === 'notStarted') actions.push('start-topic')
    else {
      if (level2 === null) actions.push('finish-level2')
      if (status !== 'strong' && concepts.length) actions.push('review-concepts')
      if (status !== 'strong' && tookSupportRoute) actions.push('rewatch-support')
      if (status !== 'strong') actions.push('retake-level')
      if (skippedQuestions) actions.push('answer-all')
      if (labAccuracy === null || topicLabs.length < 3 || labAccuracy < 70) actions.push('lab-practice')
      if (status === 'strong') actions.push('maintain')
    }
    return { topic, mastery, status, level1, level2, concepts, actions, labAccuracy, labAttempts: topicLabs.length }
  })

  const overall = Math.round(perTopic.reduce((sum, item) => sum + item.mastery, 0) / Math.max(1, perTopic.length))
  const tier: TierKey = overall >= STRONG_AT ? 'champion' : overall >= DEVELOPING_AT ? 'confident' : 'building'
  const focus = perTopic.map((item, index) => ({ item, index })).filter(({ item }) => item.status !== 'strong').sort((a, b) => a.item.mastery - b.item.mastery || a.index - b.index).slice(0, 3).map(({ item }) => item)
  const nextSteps: NextStepKey[] = ['weekly-lab', 'scam-checker']
  if (focus.length) nextSteps.push('retake-priority')
  nextSteps.push('stay-updated')

  return { overall, tier, strengths: perTopic.filter((item) => item.status === 'strong').map((item) => item.topic), focus, topics: perTopic, nextSteps }
}
