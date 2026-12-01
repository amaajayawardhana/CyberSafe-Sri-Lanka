// Explainable adaptive engine: sits between the Normal Level check and the next learning activity.
//
// Rules (proposals, to be reviewed with the supervisor and checked through pilot testing):
//  1. Route: correct / answered <= 10/15 -> 'easy' (support), otherwise 'hard' (challenge).
//  2. Weak concepts: concepts with at least one incorrect answer, ranked by share incorrect, then by count
//     incorrect, then by the order the concept first appeared. At most MAX_WEAK_CONCEPTS are kept.
//  3. Practice set (always PRACTICE_SET_SIZE questions, so time on task stays comparable between learners):
//       a. for each weak concept, in rank order: the route-stage questions on that concept, then up to one
//          retry of a Normal Level question the learner got wrong on that concept (at most MAX_RETRIES in all);
//       b. the remaining slots are filled with the other route-stage questions, in question bank order.
//     So two learners with the same score but different weak concepts get a different set and order.
//  4. Feedback: one plain-language sentence naming the weakest concept and what the practice will focus on.
// The engine is pure (no React, no storage) so it can be tested with simulated learner profiles.

import type { BilingualText, LearningQuestion, LearningStage } from '@/lib/cybersafe-question-bank'

export const PRACTICE_SET_SIZE = 15
export const SUPPORT_ROUTE_MAX = 10 / 15 // 0-10 of 15 correct gets the support route
export const MAX_WEAK_CONCEPTS = 3
export const MAX_RETRIES = 3

export type AdaptiveRoute = Exclude<LearningStage, 'normal'>
export type AnswerLogEntry = { id: string; concept: string; correct: boolean }
export type ConceptSignal = { concept: string; incorrect: number; attempted: number }
export type PracticeReason = 'weak-concept' | 'retry' | 'coverage'
export type PracticeItem = { question: LearningQuestion; reason: PracticeReason }

export type AdaptiveDecision = {
  route: AdaptiveRoute
  weakConcepts: ConceptSignal[]
  practice: PracticeItem[]
}

export function chooseRoute(correct: number, answered: number): AdaptiveRoute {
  return correct / Math.max(1, answered) <= SUPPORT_ROUTE_MAX ? 'easy' : 'hard'
}

/** Per-concept results for one stage, in the order each concept first appeared. */
export function conceptStats(log: AnswerLogEntry[]): ConceptSignal[] {
  const stats = new Map<string, ConceptSignal>()
  for (const entry of log) {
    const current = stats.get(entry.concept) ?? { concept: entry.concept, incorrect: 0, attempted: 0 }
    current.attempted += 1
    if (!entry.correct) current.incorrect += 1
    stats.set(entry.concept, current)
  }
  return [...stats.values()]
}

/** Weak concepts ranked by share incorrect, then count incorrect; ties keep first-seen order (stable sort). */
export function rankWeakConcepts(signals: ConceptSignal[], limit = MAX_WEAK_CONCEPTS): ConceptSignal[] {
  return signals
    .filter((signal) => signal.incorrect > 0)
    .map((signal, index) => ({ signal, index }))
    .sort((a, b) => b.signal.incorrect / b.signal.attempted - a.signal.incorrect / a.signal.attempted || b.signal.incorrect - a.signal.incorrect || a.index - b.index)
    .slice(0, limit)
    .map(({ signal }) => signal)
}

/**
 * Builds the adaptive practice set.
 * routePool: the route-stage questions for this skill, in bank order.
 * missedNormal: Normal Level questions the learner answered incorrectly (any order).
 */
export function selectPractice(routePool: LearningQuestion[], weakConcepts: ConceptSignal[], missedNormal: LearningQuestion[], size = PRACTICE_SET_SIZE): PracticeItem[] {
  const chosen: PracticeItem[] = []
  const used = new Set<string>()
  const add = (question: LearningQuestion, reason: PracticeReason) => {
    if (chosen.length >= size || used.has(question.id)) return
    used.add(question.id)
    chosen.push({ question, reason })
  }

  let retries = 0
  for (const { concept } of weakConcepts) {
    routePool.filter((question) => question.concept === concept).forEach((question) => add(question, 'weak-concept'))
    const retry = missedNormal.find((question) => question.concept === concept && !used.has(question.id))
    if (retry && retries < MAX_RETRIES && chosen.length < size) {
      add(retry, 'retry')
      retries += 1
    }
  }
  routePool.forEach((question) => add(question, 'coverage'))
  return chosen
}

export function decideNextActivity(input: {
  correct: number
  answered: number
  log: AnswerLogEntry[]
  routePools: Record<AdaptiveRoute, LearningQuestion[]>
  questionById: (id: string) => LearningQuestion | undefined
}): AdaptiveDecision {
  const route = chooseRoute(input.correct, input.answered)
  const weakConcepts = rankWeakConcepts(conceptStats(input.log))
  const missedNormal = input.log.filter((entry) => !entry.correct).map((entry) => input.questionById(entry.id)).filter((question): question is LearningQuestion => Boolean(question))
  return { route, weakConcepts, practice: selectPractice(input.routePools[route], weakConcepts, missedNormal) }
}

/** One explainable sentence for the learner, e.g. "We noticed that Links was difficult for you ...". */
export function explainDecision(decision: AdaptiveDecision, label: (concept: string) => BilingualText): BilingualText {
  const { weakConcepts, practice, route } = decision
  if (!weakConcepts.length) {
    return {
      en: 'You answered every question correctly, so your practice moves on to advanced scenarios across all concepts.',
      si: 'ඔබ සියලු ප්‍රශ්නවලට නිවැරදිව පිළිතුරු දුන් නිසා, ඔබේ පුහුණුව සියලු සංකල්ප ආවරණය වන උසස් අවස්ථා වෙත යයි.',
    }
  }
  const [top] = weakConcepts
  const focus = practice.filter((item) => item.reason !== 'coverage').length
  const names = (lang: 'en' | 'si') => weakConcepts.map((signal) => label(signal.concept)[lang]).join(lang === 'en' ? ', ' : ', ')
  const level = route === 'easy' ? { en: 'step-by-step support', si: 'පියවරෙන් පියවර සහාය' } : { en: 'challenge', si: 'අභියෝගාත්මක' }
  return {
    en: `We noticed that ${label(top.concept).en} was difficult for you (${top.incorrect} of ${top.attempted} incorrect). Your ${level.en} practice starts with ${focus} questions on ${names('en')}, then covers the other concepts.`,
    si: `${label(top.concept).si} ඔබට අපහසු වූ බව අපි දුටුවෙමු (${top.attempted}න් ${top.incorrect}ක් වැරදියි). ඔබේ ${level.si} පුහුණුව ${names('si')} පිළිබඳ ප්‍රශ්න ${focus}කින් ආරම්භ වී, අනෙක් සංකල්පද ආවරණය කරයි.`,
  }
}
