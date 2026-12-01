'use client'

import { useEffect, type CSSProperties } from 'react'
import { Award, Check, Printer, ShieldCheck, X, type LucideIcon } from 'lucide-react'
import { GuidancePanel } from '@/components/cybersafe-guidance'
import type { Guidance } from '@/lib/learning-guidance'

export type CertificateTopic = {
  title: string
  siTitle: string
  icon: LucideIcon
  done: boolean
  level1: { correct: number; answered: number } | null
  level2: { correct: number; answered: number } | null
}

type CertificateProps = {
  name: string
  sinhala: boolean
  topics: CertificateTopic[]
  overall: number
  issuedAt: Date
  seed: string
  earned: boolean
}

// A short, stable reference the learner can quote; the same learner and date always give the same ID.
function certificateId(seed: string, issuedAt: Date) {
  let hash = 2166136261
  for (const char of `${seed}|${issuedAt.getFullYear()}`) { hash ^= char.charCodeAt(0); hash = Math.imul(hash, 16777619) }
  return `CSL-${issuedAt.getFullYear()}-${(hash >>> 0).toString(36).toUpperCase().padStart(7, '0')}`
}

function Seal() {
  return (
    <svg viewBox="0 0 120 120" className="seal" aria-hidden="true">
      <defs><radialGradient id="cert-seal" cx="50%" cy="38%" r="70%"><stop offset="0%" stopColor="#f6d98a" /><stop offset="100%" stopColor="#d49a2c" /></radialGradient></defs>
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={60 + 54 * Math.cos((i * Math.PI) / 12)} cy={60 + 54 * Math.sin((i * Math.PI) / 12)} r="7" fill="url(#cert-seal)" />)}
      <circle cx="60" cy="60" r="52" fill="url(#cert-seal)" />
      <circle cx="60" cy="60" r="44" fill="none" stroke="#7a1633" strokeWidth="1.4" strokeDasharray="2 3" />
      <circle cx="60" cy="60" r="38" fill="#7a1633" />
      <path d="M60 28 84 36v22c0 15-10 25-24 30C46 83 36 73 36 58V36Z" fill="#e3b04b" />
      <g fill="#7a1633">
        <path d="M60 42c-4 4.600-4 11 0 15.500 4-4.500 4-10.900 0-15.500Z" />
        <path d="M60 59c-1.600-6.400-7.300-11-13-11.400.2 7.100 5.100 12.300 13 11.400Z" />
        <path d="M60 59c1.600-6.400 7.300-11 13-11.400-.2 7.100-5.100 12.300-13 11.400Z" />
        <path d="M49 61.500c3.400 3.800 6.600 5 11 5s7.600-1.200 11-5c-3.200 1.600-6.800 2.200-11 2.200s-7.800-.6-11-2.200Z" />
      </g>
    </svg>
  )
}

export function Certificate({ name, sinhala, topics, overall, issuedAt, seed, earned }: CertificateProps) {
  const t = (en: string, si: string) => (sinhala ? si : en)
  const id = certificateId(seed, issuedAt)
  const date = issuedAt.toLocaleDateString(sinhala ? 'si-LK' : 'en-LK', { day: 'numeric', month: 'long', year: 'numeric' })
  const stages = topics.reduce((sum, topic) => sum + (topic.level1 !== null ? 1 : 0) + (topic.level2 !== null ? 1 : 0), 0)

  return (
    <div className={`sl-cert ${sinhala ? 'si' : ''}`} lang={sinhala ? 'si' : 'en'}>
      <span className="frame outer" aria-hidden="true" />
      <span className="frame inner" aria-hidden="true" />
      {['tl', 'tr', 'bl', 'br'].map((corner) => <svg key={corner} className={`corner ${corner}`} viewBox="0 0 60 60" aria-hidden="true"><path d="M2 58V2h56" fill="none" stroke="#7a1633" strokeWidth="2.5" /><path d="M10 58V10h48" fill="none" stroke="#e3b04b" strokeWidth="1.5" /><path d="M20 20 30 30 20 40 10 30Z" fill="#e3b04b" /><circle cx="20" cy="30" r="2.2" fill="#7a1633" /></svg>)}
      <svg className="watermark" viewBox="0 0 120 90" fill="none" stroke="#7a1633" strokeWidth="1" aria-hidden="true"><path d="M60 8C46 26 46 54 60 74C74 54 74 26 60 8Z" /><path d="M60 74C34 66 18 46 20 24C40 28 54 48 60 74Z" /><path d="M60 74C86 66 102 46 100 24C80 28 66 48 60 74Z" /><path d="M60 74C28 76 8 64 2 46C24 44 46 56 60 74Z" /><path d="M60 74C92 76 112 64 118 46C96 44 74 56 60 74Z" /></svg>
      {!earned && <div className="ribbon" aria-hidden="true">{t('PREVIEW · NOT YET EARNED', 'පෙරදසුන · තවම ලබාගෙන නැත')}</div>}

      <div className="body">
        <div className="brand"><span><ShieldCheck /></span><b>CyberSafe</b><small>Sri Lanka</small></div>
        <p className="eyebrow">{t('Certificate of Completion', 'සම්පූර්ණ කිරීමේ සහතිකපත්‍රය')}</p>
        <p className="lead">{t('This is to certify that', 'මෙයින් සහතික කරනුයේ')}</p>
        <h2 className="name">{name || t('Learner', 'ඉගෙනුම්ලාභියා')}</h2>
        <p className="text">{t('has successfully completed all six modules of the CyberSafe Sri Lanka cyber safety learning programme, passing the normal-level check and the adaptive practice stage in every module.', 'CyberSafe ශ්‍රී ලංකා සයිබර් ආරක්ෂණ ඉගෙනුම් වැඩසටහනේ මොඩියුල හයම සාර්ථකව සම්පූර්ණ කර, සෑම මොඩියුලයකම සාමාන්‍ය මට්ටමේ පරීක්ෂාව සහ අනුවර්තී පුහුණු අදියර අවසන් කර ඇත.')}</p>

        <ul className="lessons" aria-label={t('Completed lessons', 'සම්පූර්ණ කළ පාඩම්')}>
          {topics.map((topic, index) => {
            const Icon = topic.icon
            return <li key={topic.title} className={topic.done ? 'done' : ''} style={{ '--i': index } as CSSProperties}>
              <span className="ico"><Icon /></span>
              <div><b>{sinhala ? topic.siTitle : topic.title}</b><small>{t('Level 1', '1 මට්ටම')} {topic.level1 ? `${topic.level1.correct}/${topic.level1.answered}` : '—'} · {t('Level 2', '2 මට්ටම')} {topic.level2 ? `${topic.level2.correct}/${topic.level2.answered}` : '—'}</small></div>
              <span className="tick">{topic.done ? <Check /> : null}</span>
            </li>
          })}
        </ul>

        <div className="footer">
          <div className="col"><b>{date}</b><span className="rule" /><small>{t('Date of issue', 'නිකුත් කළ දිනය')}</small></div>
          <div className="mid"><Seal /><small>{stages}/{topics.length * 2} {t('stages', 'අදියර')} · {overall}% {t('confidence', 'විශ්වාසය')}</small></div>
          <div className="col"><b>{id}</b><span className="rule" /><small>{t('Certificate ID', 'සහතික අංකය')}</small></div>
        </div>
        <p className="issuer"><Award />{t('Issued digitally by the CyberSafe Sri Lanka learning platform', 'CyberSafe ශ්‍රී ලංකා ඉගෙනුම් වේදිකාව මගින් ඩිජිටල් ආකාරයෙන් නිකුත් කරන ලදී')}</p>
      </div>
    </div>
  )
}

type DialogProps = CertificateProps & {
  onClose: () => void
  earnedCount: number
  totalCount: number
  guidance: Guidance
  conceptLabel: (concept: string) => { en: string; si: string }
  onPracticeTopic: (topic: string) => void
  onLabTopic: (topic: string) => void
}

export function CertificateDialog({ onClose, sinhala, earnedCount, totalCount, guidance, conceptLabel, onPracticeTopic, onLabTopic, ...certificate }: DialogProps) {
  const t = (en: string, si: string) => (sinhala ? si : en)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="sl-cert-modal" role="dialog" aria-modal="true" aria-label={t('Your certificate', 'ඔබේ සහතිකපත්‍රය')}>
      <div className="sl-cert-bar">
        <p>{certificate.earned ? t('Congratulations! You completed all six lessons.', 'සුබ පැතුම්! ඔබ පාඩම් හයම සම්පූර්ණ කළා.') : t(`Preview: ${earnedCount} of ${totalCount} lessons completed so far.`, `පෙරදසුන: පාඩම් ${totalCount}න් ${earnedCount}ක් සම්පූර්ණයි.`)}</p>
        <button onClick={() => window.print()}><Printer className="size-4" />{t('Print / Save as PDF', 'මුද්‍රණය / PDF ලෙස සුරකින්න')}</button>
        <button className="close" onClick={onClose} aria-label={t('Close certificate', 'සහතිකපත්‍රය වසන්න')}><X className="size-4" /></button>
      </div>
      <div className="sl-cert-scroll">
        <div className="sl-cert-col">
          <Certificate {...certificate} sinhala={sinhala} />
          <GuidancePanel guidance={guidance} sinhala={sinhala} conceptLabel={conceptLabel} onPracticeTopic={onPracticeTopic} onLabTopic={onLabTopic} topicInfo={(title) => certificate.topics.find((topic) => topic.title === title)} />
        </div>
      </div>
    </div>
  )
}
