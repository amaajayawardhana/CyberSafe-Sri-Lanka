'use client'

import type { CSSProperties } from 'react'
import { ArrowRight, Check, FlaskConical, Lightbulb, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react'
import type { ActionKey, Guidance, NextStepKey, TierKey, TopicStatusKey } from '@/lib/learning-guidance'

type Bilingual = { en: string; si: string }

const TIER: Record<TierKey, { title: Bilingual; body: Bilingual }> = {
  champion: {
    title: { en: 'Outstanding work. You are a cyber safety champion.', si: 'විශිෂ්ටයි! ඔබ සයිබර් ආරක්ෂණ චැම්පියන් කෙනෙක්.' },
    body: { en: 'Your results show strong habits across the programme. Keep them sharp and share what you know with family and friends.', si: 'ඔබේ ප්‍රතිඵල වැඩසටහන පුරා ශක්තිමත් පුරුදු පෙන්වයි. ඒවා රැකගෙන ඔබ දන්නා දේ පවුලේ අය සහ මිතුරන් සමඟ බෙදාගන්න.' },
  },
  confident: {
    title: { en: 'Well done. You are building confident habits.', si: 'හොඳයි! ඔබ විශ්වාසදායක පුරුදු ගොඩනගමින් සිටී.' },
    body: { en: 'You handle most situations safely. A little more practice on the topics below will make your skills solid.', si: 'ඔබ බොහෝ අවස්ථා ආරක්ෂිතව හසුරුවයි. පහත මාතෘකා තව ටිකක් පුහුණු කිරීමෙන් ඔබේ කුසලතා ශක්තිමත් වේ.' },
  },
  building: {
    title: { en: 'A great start. Keep building.', si: 'විශිෂ්ට ආරම්භයක්. දිගටම ගොඩනගන්න.' },
    body: { en: 'You have covered every lesson. Focus on the topics below and repeat the stages to strengthen your understanding.', si: 'ඔබ සියලු පාඩම් ආවරණය කළා. පහත මාතෘකා කෙරෙහි අවධානය යොමු කර අදියර නැවත කර ඔබේ අවබෝධය ශක්තිමත් කරගන්න.' },
  },
}

const STATUS: Record<TopicStatusKey, Bilingual> = {
  strong: { en: 'Strong', si: 'ශක්තිමත්' },
  developing: { en: 'Developing', si: 'වර්ධනය වෙමින්' },
  priority: { en: 'Needs focus', si: 'අවධානය අවශ්‍යයි' },
  notStarted: { en: 'Not started', si: 'ආරම්භ කර නැත' },
}

const ACTION: Record<ActionKey, Bilingual> = {
  'start-topic': { en: 'Start this lesson to get your first score.', si: 'ඔබේ පළමු ලකුණු ලබාගැනීමට මෙම පාඩම ආරම්භ කරන්න.' },
  'finish-level2': { en: 'Complete the adaptive practice stage (Level 2).', si: 'අනුවර්තී පුහුණු අදියර (2 මට්ටම) සම්පූර්ණ කරන්න.' },
  'review-concepts': { en: 'Revisit the concepts you missed (shown above).', si: 'ඔබ වැරදූ සංකල්ප (ඉහත පෙන්වා ඇත) නැවත සමාලෝචනය කරන්න.' },
  'rewatch-support': { en: 'Rewatch the support video, then retry the adaptive practice.', si: 'සහාය වීඩියෝව නැවත බලා, අනුවර්තී පුහුණුව නැවත උත්සාහ කරන්න.' },
  'retake-level': { en: 'Retake the quiz to beat your best score.', si: 'ඔබේ හොඳම ලකුණු ඉක්මවීමට ප්‍රශ්නාවලිය නැවත කරන්න.' },
  'answer-all': { en: 'You finished a stage early. Answer all 15 questions for a fuller picture.', si: 'ඔබ අදියරක් කලින් අවසන් කළා. පූර්ණ චිත්‍රයක් සඳහා ප්‍රශ්න 15ටම පිළිතුරු දෙන්න.' },
  'lab-practice': { en: 'Try at least 3 scenarios in the Practice lab.', si: 'පුහුණු විද්‍යාගාරයේ අවම වශයෙන් අවස්ථා 3ක් උත්සාහ කරන්න.' },
  maintain: { en: 'Keep it up. A quick lab scenario now and then keeps this skill sharp.', si: 'දිගටම කරගෙන යන්න. විටින් විට විද්‍යාගාර අවස්ථාවක් කිරීමෙන් මෙම කුසලතාව තියුණුව තබාගන්න.' },
}

const NEXT_STEP: Record<NextStepKey, Bilingual> = {
  'weekly-lab': { en: 'Do a few Practice lab scenarios every week to keep your instincts sharp.', si: 'ඔබේ සහජ බුද්ධිය තියුණුව තබාගැනීමට සෑම සතියකම පුහුණු විද්‍යාගාර අවස්ථා කිහිපයක් කරන්න.' },
  'scam-checker': { en: 'Paste suspicious messages into the Scam detection check before you tap or reply.', si: 'ක්ලික් කිරීමට හෝ පිළිතුරු දීමට පෙර සැක සහිත පණිවිඩ වංචා හඳුනාගැනීමේ පරීක්ෂාවට අලවන්න.' },
  'retake-priority': { en: 'Retake the priority topics above in a week or two and watch your score grow.', si: 'ඉහත ප්‍රමුඛ මාතෘකා සති එකකින් දෙකකින් නැවත කර ඔබේ ලකුණු වැඩිවෙන හැටි බලන්න.' },
  'stay-updated': { en: 'Scams change often. Watch the Scam watch ticker for new tricks and warn family and friends.', si: 'වංචා නිතර වෙනස් වේ. නව උපක්‍රම සඳහා වංචා අනතුරු ඇඟවීම් පුවරුව බලා පවුලේ අයට සහ මිතුරන්ට අනතුරු අඟවන්න.' },
}

type GuidancePanelProps = {
  guidance: Guidance
  sinhala: boolean
  topicInfo: (topic: string) => { siTitle: string; icon: LucideIcon } | undefined
  conceptLabel: (concept: string) => Bilingual
  onPracticeTopic: (topic: string) => void
  onLabTopic: (topic: string) => void
}

export function GuidancePanel({ guidance, sinhala, topicInfo, conceptLabel, onPracticeTopic, onLabTopic }: GuidancePanelProps) {
  const lang = sinhala ? 'si' : 'en'
  const t = (en: string, si: string) => (sinhala ? si : en)
  const tier = TIER[guidance.tier]

  return (
    <section className="sl-guide" aria-label={t('What to learn next', 'ඊළඟට ඉගෙන ගත යුතු දේ')}>
      <p className="eyebrow"><Sparkles className="size-3.5" />{t('What to learn next', 'ඊළඟට ඉගෙන ගත යුතු දේ')}</p>
      <h2>{tier.title[lang]}</h2>
      <p className="lead">{tier.body[lang]} <b>{t(`Overall mastery ${guidance.overall}%`, `සමස්ත ප්‍රවීණතාව ${guidance.overall}%`)}</b></p>

      {guidance.strengths.length > 0 && <div className="strengths"><span>{t('Your strengths', 'ඔබේ ශක්තීන්')}</span>{guidance.strengths.map((title) => <em key={title}><Check className="size-3.5" />{sinhala ? topicInfo(title)?.siTitle : title}</em>)}</div>}

      {guidance.focus.length > 0 && <>
        <h3>{t('Keep learning these topics', 'මෙම මාතෘකා දිගටම ඉගෙන ගන්න')}</h3>
        <div className="focus">
          {guidance.focus.map((item, index) => {
            const info = topicInfo(item.topic)
            const Icon = info?.icon ?? ShieldCheck
            return (
              <article key={item.topic} style={{ '--i': index } as CSSProperties}>
                <header><span className="ico"><Icon className="size-5" /></span><div><b>{sinhala ? info?.siTitle : item.topic}</b><small>{STATUS[item.status][lang]} · {item.mastery}%</small></div></header>
                <div className="bar"><i style={{ width: `${item.mastery}%` }} /></div>
                {item.concepts.length > 0 && <div className="concepts"><span>{t('Concepts to revisit', 'නැවත සමාලෝචනය කළ යුතු සංකල්ප')}</span>{item.concepts.map((concept) => <em key={concept.concept}>{conceptLabel(concept.concept)[lang]} · {concept.incorrect}/{concept.attempted}</em>)}</div>}
                <ul>{item.actions.map((action) => <li key={action}><Check className="size-3.5" />{ACTION[action][lang]}</li>)}</ul>
                <div className="go">
                  <button onClick={() => onPracticeTopic(item.topic)}>{t('Open lesson', 'පාඩම විවෘත කරන්න')}<ArrowRight className="size-3.5" /></button>
                  <button className="alt" onClick={() => onLabTopic(item.topic)}><FlaskConical className="size-3.5" />{t('Practice lab', 'පුහුණු විද්‍යාගාරය')}</button>
                </div>
              </article>
            )
          })}
        </div>
      </>}

      <h3>{t('Habits to keep', 'රැකගත යුතු පුරුදු')}</h3>
      <ul className="steps">{guidance.nextSteps.map((step) => <li key={step}><Lightbulb className="size-4" />{NEXT_STEP[step][lang]}</li>)}</ul>
      <p className="why">{t('How this is worked out: each topic is scored from your best accuracy in its two stages. Topics below 85% are suggested, lowest first, with the concepts you missed most often.', 'මෙය ගණනය කරන ආකාරය: සෑම මාතෘකාවක්ම ලකුණු කරන්නේ එහි අදියර දෙකේ ඔබේ හොඳම නිරවද්‍යතාවෙනි. 85%ට අඩු මාතෘකා, අඩුම ඒවා මුලින්, වැඩිපුරම වැරදූ සංකල්ප සමඟ යෝජනා කෙරේ.')}</p>
    </section>
  )
}
