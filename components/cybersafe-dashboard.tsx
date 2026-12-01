'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { questionBank, storyboards, type LearningStage } from '@/lib/cybersafe-question-bank'
import '@/app/dashboard.css'
import { CertificateDialog } from '@/components/cybersafe-certificate'
import { buildGuidance } from '@/lib/learning-guidance'
import { chooseRoute, conceptStats, decideNextActivity, explainDecision, rankWeakConcepts, selectPractice, type AdaptiveDecision } from '@/lib/adaptive-engine'
import {
  ArrowRight,
  Award,
  Info,
  RefreshCw,
  BookOpen,
  Bot,
  CalendarDays,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  Compass,
  Eye,
  FlaskConical,
  Flame,
  Globe2,
  GraduationCap,
  Languages,
  Lightbulb,
  LockKeyhole,
  LogOut,
  Medal,
  MessageCircle,
  Moon,
  PartyPopper,
  Play,
  Rocket,
  Search,
  ShieldCheck,
  Siren,
  Star,
  Sun,
  Target,
  TrendingUp,
  Trophy,
  TriangleAlert,
  X,
  Zap,
} from 'lucide-react'

const skills = [
  { title: 'Phishing', siTitle: 'ෆිෂිං', subtitle: 'Spot the warning signs', siSubtitle: 'අනතුරු ලකුණු හඳුනාගන්න', icon: Eye, tone: 'mint', progress: 72 },
  { title: 'Online scams', siTitle: 'අන්තර්ජාල වංචා', subtitle: 'Stay one step ahead', siSubtitle: 'එක් පියවරක් ඉදිරියෙන් සිටින්න', icon: Target, tone: 'peach', progress: 48 },
  { title: 'OTP safety', siTitle: 'OTP ආරක්ෂාව', subtitle: 'Keep codes private', siSubtitle: 'කේත රහසිගතව තබාගන්න', icon: LockKeyhole, tone: 'blue', progress: 34 },
  { title: 'Password safety', siTitle: 'මුරපද ආරක්ෂාව', subtitle: 'Build stronger habits', siSubtitle: 'වඩා හොඳ පුරුදු ගොඩනගන්න', icon: ShieldCheck, tone: 'lavender', progress: 64 },
  { title: 'Social engineering', siTitle: 'සමාජ ඉංජිනේරුකරණය', subtitle: 'Think before you trust', siSubtitle: 'විශ්වාස කිරීමට පෙර සිතන්න', icon: Compass, tone: 'sun', progress: 22 },
  { title: 'Safe browsing', siTitle: 'ආරක්ෂිත බ්‍රවුසින්', subtitle: 'Browse with confidence', siSubtitle: 'විශ්වාසයෙන් බ්‍රවුස් කරන්න', icon: Globe2, tone: 'sky', progress: 56 },
]

const navItems = [
  { label: 'My learning', siLabel: 'මගේ ඉගෙනීම', icon: BookOpen },
  { label: 'Practice lab', siLabel: 'පුහුණු විද්‍යාගාරය', icon: Zap },
  { label: 'Progress', siLabel: 'ප්‍රගතිය', icon: TrendingUp },
] 

const siText: Record<string, string> = {
  'Your learning space is ready': 'ඔබේ ඉගෙනුම් අවකාශය සූදානම්',
  'Good morning,': 'සුභ උදෑසනක්,',
  'Small steps make a safer digital life. Let\'s continue building your confidence today.': 'කුඩා පියවර ආරක්ෂිත ඩිජිටල් ජීවිතයක් ගොඩනගයි. අදත් ඔබේ විශ්වාසය වර්ධනය කරමු.',
  'Ask CyberSafe': 'CyberSafeගෙන් අසන්න',
  'Recommended next': 'ඊළඟට නිර්දේශිත',
  'Can you spot a scam?': 'ඔබට වංචාවක් හඳුනාගත හැකිද?',
  'A quick 5-minute scenario practice, chosen for you based on your progress.': 'ඔබේ ප්‍රගතිය අනුව තෝරාගත් මිනිත්තු 5ක ඉක්මන් පුහුණුවක්.',
  'Start practice': 'පුහුණුව ආරම්භ කරන්න',
  'Your learning streak': 'ඔබේ ඉගෙනුම් අඛණ්ඩතාව',
  'days': 'දින',
  'Your toolkit': 'ඔබේ මෙවලම් කට්ටලය',
  'Six skills for safer days': 'ආරක්ෂිත දින සඳහා කුසලතා හයක්',
  'View all': 'සියල්ල බලන්න',
  'Continue learning': 'ඉගෙනීම දිගටම කරගෙන යන්න',
  'Your next lesson': 'ඔබේ ඊළඟ පාඩම',
  'Your progress': 'ඔබේ ප්‍රගතිය',
  'overall confidence': 'සමස්ත විශ්වාසය',
  'Topic quiz': 'මාතෘකා ප්‍රශ්නාවලිය',
  'correct': 'නිවැරදි',
  'Question': 'ප්‍රශ්නය',
  'Submit answer': 'පිළිතුර යවන්න',
  'Quiz complete': 'ප්‍රශ්නාවලිය සම්පූර්ණයි',
  'Close quiz': 'ප්‍රශ්නාවලිය වසන්න',
}

const translate = (text: string, sinhala: boolean) => sinhala ? (siText[text] ?? text) : text

const LEVEL1_TOTAL = 15
const LEVEL2_TOTAL = 15
const questionsFor = (topic: string, stage: LearningStage) => questionBank.filter((question) => question.skill === skillCode[topic] && question.stage === stage)
const questionById = (id: string) => questionBank.find((question) => question.id === id)
const skillCode: Record<string, string> = { Phishing: 'PH', 'Online scams': 'SC', 'OTP safety': 'OT', 'Password safety': 'PW', 'Social engineering': 'SE', 'Safe browsing': 'SB' }
const conceptLabels: Record<string, { en: string; si: string }> = {
  'After exposure and stronger protection': { en: 'After exposure and stronger protection', si: 'තොරතුරු හෙළිවූ පසු ගිණුම ආරක්ෂා කිරීම' },
  'Authority and identity': { en: 'Authority and identity', si: 'බලධාරී බව සහ අනන්‍යතාව' },
  'Calls and message requests': { en: 'Calls and message requests', si: 'ඇමතුම් සහ පණිවිඩ ඉල්ලීම්' },
  'Downloads and extensions': { en: 'Downloads and extensions', si: 'බාගැනීම් සහ දිගු' },
  'Fake jobs and fees': { en: 'Fake jobs and fees', si: 'ව්‍යාජ රැකියා සහ ගාස්තු' },
  'Fake technical support': { en: 'Fake technical support', si: 'ව්‍යාජ තාක්ෂණික සහාය' },
  'Fear and pressure': { en: 'Fear and pressure', si: 'බිය සහ පීඩනය' },
  'Friends, family and social proof': { en: 'Friends, family and social proof', si: 'මිතුරන්, පවුලේ අය සහ සමාජ විශ්වාසය' },
  'Gifts and curiosity': { en: 'Gifts and curiosity', si: 'තෑගි සහ කුතුහලය' },
  'HTTPS and warning signs': { en: 'HTTPS and warning signs', si: 'HTTPS සහ අනතුරු ලකුණු' },
  Impersonation: { en: 'Impersonation', si: 'වෙනත් අයෙකු ලෙස පෙනී සිටීම' },
  'Investment promises': { en: 'Investment promises', si: 'ආයෝජන පොරොන්දු' },
  Links: { en: 'Links', si: 'සබැඳි' },
  'Marketplace and payment': { en: 'Marketplace and payment', si: 'වෙළඳපොළ සහ ගෙවීම්' },
  'Meaning and purpose': { en: 'Meaning and purpose', si: 'අර්ථය සහ අරමුණ' },
  'Password manager': { en: 'Password manager', si: 'මුරපද කළමනාකරු' },
  'Payment and approval': { en: 'Payment and approval', si: 'ගෙවීම් සහ අනුමැතිය' },
  'Phishing Definition': { en: 'Phishing definition', si: 'ෆිෂිං යනු කුමක්ද' },
  Pressure: { en: 'Pressure and urgency', si: 'පීඩනය සහ හදිසිය' },
  'Prize and charity requests': { en: 'Prize and charity requests', si: 'ත්‍යාග සහ පුණ්‍ය ඉල්ලීම්' },
  Recovery: { en: 'Recovery', si: 'ආරක්ෂිතව නැවත යථා තත්ත්වයට පත්වීම' },
  'Recovery and device': { en: 'Recovery and device security', si: 'ප්‍රතිසාධනය සහ උපාංග ආරක්ෂාව' },
  'Reuse and breaches': { en: 'Password reuse and breaches', si: 'මුරපද නැවත භාවිතය සහ දත්ත හෙළිවීම්' },
  'Second step and passkeys': { en: 'Second step and passkeys', si: 'දෙවන පියවර සහ passkey' },
  Secrets: { en: 'Secrets and account details', si: 'රහස් සහ ගිණුම් තොරතුරු' },
  'Shared devices and public Wi-Fi': { en: 'Shared devices and public Wi-Fi', si: 'පොදු උපාංග සහ පොදු Wi-Fi' },
  'Strong unique passwords': { en: 'Strong, unique passwords', si: 'ශක්තිමත්, වෙනස් මුරපද' },
  'Trusted-person impersonation': { en: 'Trusted-person impersonation', si: 'විශ්වාස කරන පුද්ගලයෙකු ලෙස පෙනී සිටීම' },
  'Unexpected codes': { en: 'Unexpected codes', si: 'නොසිතූ කේත' },
  'Updates and privacy': { en: 'Updates and privacy', si: 'යාවත්කාලීන සහ පෞද්ගලිකත්වය' },
  Verification: { en: 'Independent verification', si: 'ස්වාධීනව තහවුරු කිරීම' },
  'Website addresses and search': { en: 'Website addresses and search', si: 'වෙබ් ලිපින සහ සෙවීම' },
}
const currentLanguage = (language: string): 'en' | 'si' => language === 'සිං' ? 'si' : 'en'

type ConceptResult = { concept: string; incorrect: number; attempted: number }
type QuizRecord = { topic: string; kind: 'attempt' | 'learning'; level: 1 | 2; correct: number; total: number; answered?: number; concepts?: ConceptResult[]; passed: boolean; failedQuestion?: string; at: string }
// A learner may finish a stage early once they have answered at least this many questions.
const MIN_ANSWERED_TO_FINISH = 5

// Replays a learner's saved records for one topic and works out where they are.
function topicStatus(records: QuizRecord[], topic: string) {
  let level1Passed = false, level2Passed = false, attempts = 0, bestLevel1 = 0, bestLevel2 = 0, answered1 = 15, answered2 = 15
  for (const record of records) {
    if (record.topic !== topic || record.kind !== 'attempt' || record.total !== 15) continue // Ignore legacy 5/10-item quiz records.
    if (record.level === 1) { attempts += 1; level1Passed = true; if (record.correct >= bestLevel1) answered1 = record.answered ?? record.total; bestLevel1 = Math.max(bestLevel1, record.correct) }
    else { level2Passed = true; if (record.correct >= bestLevel2) answered2 = record.answered ?? record.total; bestLevel2 = Math.max(bestLevel2, record.correct) }
  }
  const points = bestLevel1 + bestLevel2
  return { level1Passed, level2Passed, attempts, bestLevel1, bestLevel2, answered1, answered2, needsLearning: false, progress: Math.round((points / (LEVEL1_TOTAL + LEVEL2_TOTAL)) * 100) }
}

// Lesson videos follow the adaptive design: intro before the normal check, then a support or challenge video chosen by the score.
const lessonVideos: Record<string, Partial<Record<LearningStage, string>>> = {
  Phishing: { normal: '/videos/Phishing_1.mp4', easy: '/videos/Phishing_2.mp4', hard: '/videos/Phishing_3.mp4' },
  'Online scams': { normal: '/videos/Scam_1.mp4', easy: '/videos/Scam_2.mp4', hard: '/videos/Scam_3.mp4' },
  'OTP safety': { normal: '/videos/OTP_1.mp4', easy: '/videos/OTP_2.mp4', hard: '/videos/OTP_3.mp4' },
  'Password safety': { normal: '/videos/PWD_1.mp4', easy: '/videos/PWD_2.mp4', hard: '/videos/PWD_3.mp4' },
  'Social engineering': { normal: '/videos/Social_1.mp4', easy: '/videos/Social_2.mp4', hard: '/videos/Social_3.mp4' },
  'Safe browsing': { normal: '/videos/SafeBrowsing_1.mp4', easy: '/videos/SafeBrowsing_2.mp4', hard: '/videos/SafeBrowsing_3.mp4' },
}

type LabAttempt = { topic: string; score: number; at: string }
const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
// A calendar day as a whole number in the learner's own time zone, so streaks follow their local days.
const dayIndex = (value: string | Date) => { const d = new Date(value); return Math.round(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000) }
const shuffleIds = (topic: string) => {
  const ids = questionBank.filter((question) => question.skill === skillCode[topic]).map((question) => question.id)
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]] }
  return ids
}

function renderChatInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>
    if (part.length > 2 && part.startsWith('`') && part.endsWith('`')) return <code key={index} className="rounded bg-[#f5ecee] px-1 py-0.5 text-[11px]">{part.slice(1, -1)}</code>
    return part
  })
}

function ChatText({ text }: { text: string }) {
  const out: ReactNode[] = []
  let items: string[] = []
  const flush = () => {
    if (items.length) out.push(<ul key={`list-${out.length}`} className="my-1 list-disc space-y-1 pl-4">{items.map((item, index) => <li key={index}>{renderChatInline(item)}</li>)}</ul>)
    items = []
  }
  text.replace(/\r/g, '').split('\n').forEach((line) => {
    const bullet = line.match(/^\s*(?:[-*\u2022]|\d+[.)])\s+(.*)$/)
    if (bullet) { items.push(bullet[1]); return }
    flush()
    if (line.trim()) out.push(<p key={`p-${out.length}`} className="[&:not(:first-child)]:mt-2">{renderChatInline(line.replace(/^#+\s*/, ''))}</p>)
  })
  flush()
  return <>{out}</>
}


// Animated progress ring used on the home and progress pages.
function Ring({ id, value, size = 92, stroke = 10 }: { id: string; value: number; size?: number; stroke?: number }) {
  const radius = (size - stroke) / 2
  const length = 2 * Math.PI * radius
  const offset = length * (1 - Math.max(0, Math.min(100, value)) / 100)
  return (
    <div className="sl-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <defs><linearGradient id={`slg-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#7a1633" /><stop offset="100%" stopColor="#e3b04b" /></linearGradient></defs>
        <circle className="bg" cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} />
        <circle className="fg" cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} stroke={`url(#slg-${id})`} strokeDasharray={length} strokeDashoffset={offset} style={{ '--len': length, '--off': offset } as CSSProperties} />
      </svg>
      <b>{value}%</b>
    </div>
  )
}

export function CyberSafeDashboard({ onLogout }: { onLogout?: () => void }) {
  const [activeNav, setActiveNav] = useState('My learning')
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([])
  const [chatInput, setChatInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [chatError, setChatError] = useState('')
  const chatScrollRef = useRef<HTMLDivElement>(null)
  const [language, setLanguage] = useState('EN')
  const [darkMode, setDarkMode] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [tipIndex, setTipIndex] = useState(0)
  const [profileName, setProfileName] = useState('Learner')
  const [profileEmail, setProfileEmail] = useState('')
  const [certOpen, setCertOpen] = useState(false)
  const [dataState, setDataState] = useState<'loading' | 'ready' | 'guest' | 'offline'>('loading')
  const [labAttempts, setLabAttempts] = useState<LabAttempt[]>([])
  const [profileMessage, setProfileMessage] = useState('')
  const [activeQuiz, setActiveQuiz] = useState<string | null>(null)
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizStage, setQuizStage] = useState<LearningStage>('normal')
  const [adaptivePath, setAdaptivePath] = useState<LearningStage | null>(null)
  const [decision, setDecision] = useState<AdaptiveDecision | null>(null)
  const weakConcepts = decision?.weakConcepts ?? []
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizAnswered, setQuizAnswered] = useState(15)
  const [answerChecked, setAnswerChecked] = useState(false)
  const [quizLog, setQuizLog] = useState<{ id: string; chosen: number; correct: boolean; concept: string }[]>([])
  const [quizView, setQuizView] = useState<'intro' | 'quiz' | 'recommendation' | 'lesson' | 'evaluation'>('intro')
  const [quizRecords, setQuizRecords] = useState<QuizRecord[]>([])
  const [quizNotice, setQuizNotice] = useState('')
  const [labTopic, setLabTopic] = useState('Phishing')
  const [labQueue, setLabQueue] = useState<string[]>(() => shuffleIds('Phishing'))
  const [labPos, setLabPos] = useState(0)
  const [labChoice, setLabChoice] = useState<number | null>(null)
  const [labChecked, setLabChecked] = useState(false)
  const [labNotice, setLabNotice] = useState('')
  const [scamText, setScamText] = useState('')
  const [scamResult, setScamResult] = useState<{ label: string; confidence: number | null } | null>(null)
  const [scamLoading, setScamLoading] = useState(false)
  const [scamError, setScamError] = useState('')
  const ticker: [string, string][] = [
    ['Fake bill and disconnection SMS', 'ව්‍යාජ බිල් සහ විසන්ධි කිරීමේ SMS'],
    ['Foreign job fee scams', 'විදේශ රැකියා ගාස්තු වංචා'],
    ['Prize and lottery messages', 'ත්‍යාග සහ ලොතරැයි පණිවිඩ'],
    ['"Bank officer" OTP calls', '"බැංකු නිලධාරී" OTP ඇමතුම්'],
    ['Fake payment screenshots', 'ව්‍යාජ ගෙවීම් තිර රූ'],
    ['Cousin-in-trouble messages', 'ඥාතියා අමාරුවේ යැයි පණිවිඩ'],
  ]
  

  // Rotates the daily safety tip gently.
  useEffect(() => {
    const timer = window.setInterval(() => setTipIndex((index) => index + 1), 9000)
    return () => window.clearInterval(timer)
  }, [])


  // Practice lab scenarios come from the same bilingual question bank as the lessons, shuffled per topic.
  const labQuestion = questionBank.find((question) => question.id === labQueue[labPos % Math.max(labQueue.length, 1)])
  const chooseLabTopic = (topic: string) => {
    setLabTopic(topic)
    setLabQueue(shuffleIds(topic))
    setLabPos(0)
    setLabChoice(null)
    setLabChecked(false)
    setLabNotice('')
  }
  const nextLab = () => { setLabPos((pos) => pos + 1); setLabChoice(null); setLabChecked(false); setLabNotice('') }
  const checkLab = async () => {
    if (!labQuestion || labChoice === null || labChecked) return
    const score = labChoice === labQuestion.answer ? 100 : 0
    setLabChecked(true)
    setLabAttempts((list) => [...list, { topic: labTopic, score, at: new Date().toISOString() }])
    const token = authToken()
    if (!token) { setLabNotice('You are not signed in, so this practice result will be lost when you leave.'); return }
    try {
      const response = await fetch(`${API}/api/progress/labs`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ topic: labTopic, score }) })
      if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error || 'Your practice result could not be saved.')
    } catch (error) {
      setLabNotice(error instanceof TypeError ? 'Could not reach the CyberSafe server. This practice result was not saved.' : error instanceof Error ? error.message : 'Your practice result could not be saved.')
    }
  }

  const checkScamMessage = async () => {
    if (scamText.trim().length < 5) return
    setScamLoading(true)
    setScamError('')
    setScamResult(null)
    try {
      const response = await fetch(API + '/api/scam-detection', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: scamText }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Unable to check this message.')
      setScamResult({ label: data.label, confidence: data.confidence })
    } catch (error) {
      setScamError(error instanceof Error ? error.message : 'Unable to check this message.')
    } finally {
      setScamLoading(false)
    }
  }

  useEffect(() => {
    const box = chatScrollRef.current
    if (box) box.scrollTop = box.scrollHeight
  }, [chatMessages, chatLoading, chatError, chatOpen])

  const sendChat = async (question?: string) => {
    const text = (question ?? chatInput).trim()
    if (!text || chatLoading) return
    const history = [...chatMessages, { role: 'user' as const, text }]
    setChatMessages(history)
    setChatInput('')
    setChatError('')
    setChatLoading(true)
    try {
      const response = await fetch(API + '/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.map((message) => ({ role: message.role, content: message.text })), language: language === 'සිං' ? 'si' : 'en' }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'The assistant could not answer right now.')
      setChatMessages([...history, { role: 'assistant', text: data.reply }])
    } catch (error) {
      setChatError(error instanceof TypeError ? 'Could not reach the CyberSafe server. Please check that the backend is running.' : error instanceof Error ? error.message : 'The assistant could not answer right now.')
    } finally {
      setChatLoading(false)
    }
  }

  const saveProfile = async () => {
    setProfileMessage('')
    const token = typeof window !== 'undefined' ? sessionStorage.getItem('cybersafe_token') : null
    try {
      if (token) {
        const response = await fetch(API + '/api/me', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ name: profileName }) })
        if (!response.ok) throw new Error('Profile could not be saved.')
        const data = await response.json()
        setProfileName(data.user.name)
        setProfileEmail(data.user.email)
      }
      setProfileMessage('Profile saved.')
    } catch (error) {
      setProfileMessage(error instanceof Error ? error.message : 'Profile could not be saved.')
    }
  }

  const logout = async () => {
    const token = typeof window !== 'undefined' ? sessionStorage.getItem('cybersafe_token') : null
    if (token) {
      await fetch(API + '/api/logout', { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }).catch(() => undefined)
      sessionStorage.removeItem('cybersafe_token')
    }
    onLogout?.()
  }

  const authToken = () => (typeof window !== 'undefined' ? sessionStorage.getItem('cybersafe_token') : null)

  // Loads this learner's profile, quiz records and practice-lab history from the backend.
  const loadData = async () => {
    const token = authToken()
    if (!token) { setDataState('guest'); setProfileName('Guest'); return }
    setDataState('loading')
    try {
      const headers = { Authorization: `Bearer ${token}` }
      const [me, records, labs] = await Promise.all([fetch(API + '/api/me', { headers }), fetch(API + '/api/quiz/records', { headers }), fetch(API + '/api/progress', { headers })])
      if (me.status === 401) { sessionStorage.removeItem('cybersafe_token'); onLogout?.(); return }
      if (!me.ok || !records.ok || !labs.ok) throw new Error('Your saved progress could not be loaded.')
      const [meData, recordData, labData] = await Promise.all([me.json(), records.json(), labs.json()])
      setProfileName(meData.user.name)
      setProfileEmail(meData.user.email)
      setQuizRecords(recordData.records)
      setLabAttempts(labData.labs ?? [])
      setQuizNotice('')
      setDataState('ready')
    } catch {
      setDataState('offline')
    }
  }
  useEffect(() => { loadData() // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Keeps the record in the page straight away and saves it to the backend.
  const saveRecord = async (record: Omit<QuizRecord, 'at'>) => {
    setQuizRecords((list) => [...list, { ...record, at: new Date().toISOString() }])
    const token = authToken()
    if (!token) { setQuizNotice('You are not signed in, so this progress will be lost when you leave.'); return }
    try {
      const response = await fetch(API + '/api/quiz/records', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(record) })
      if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error || 'Your progress could not be saved.')
    } catch (error) {
      setQuizNotice(error instanceof TypeError ? 'Could not reach the CyberSafe server. This progress was not saved.' : error instanceof Error ? error.message : 'Your progress could not be saved.')
    }
  }

  // The normal check is the fixed 15-item diagnostic; the support/challenge stage uses the engine's personalised set.
  const stageQuestions = (topic: string, stage: LearningStage) =>
    stage !== 'normal' && decision?.route === stage && decision.practice.length ? decision.practice.map((item) => item.question) : questionsFor(topic, stage)

  const startStage = (stage: LearningStage) => {
    setQuizStage(stage)
    setQuizIndex(0)
    setSelectedAnswer(null)
    setQuizScore(0)
    setAnswerChecked(false)
    setQuizLog([])
    setQuizView('quiz')
  }

  const startLevel1 = () => startStage('normal')

  // A learner who already finished the normal check can go straight to the adaptive route their score earned.
  const lastNormalRecord = (topic: string | null) => [...quizRecords].reverse().find((record) => record.topic === topic && record.kind === 'attempt' && record.level === 1 && record.total === 15)
  const resumeAdaptive = () => {
    const last = lastNormalRecord(activeQuiz)
    if (!last) return
    const answered = last.answered ?? last.total
    // Saved records keep per-concept counts and the last missed question, so retries fall back to that one item.
    const missed = last.failedQuestion ? questionById(last.failedQuestion) : undefined
    const saved = rankWeakConcepts(last.concepts ?? [])
    const weak = saved.length ? saved : missed ? [{ concept: missed.concept, incorrect: 1, attempted: 1 }] : []
    const route = chooseRoute(last.correct, answered)
    setQuizScore(last.correct)
    setQuizAnswered(answered)
    setAdaptivePath(route)
    setDecision({ route, weakConcepts: weak, practice: selectPractice(questionsFor(activeQuiz!, route), weak, missed ? [missed] : []) })
    setQuizView('lesson')
  }

  // Start at the introduction storyboard; stage scores are saved under the existing level 1/2 record contract.
  const openQuiz = (title: string) => {
    setActiveQuiz(title)
    setQuizNotice('')
    setAdaptivePath(null)
    setDecision(null)
    setQuizStage('normal')
    setQuizIndex(0)
    setSelectedAnswer(null)
    setQuizScore(0)
    setQuizAnswered(15)
    setAnswerChecked(false)
    setQuizLog([])
    setQuizView('intro')
  }

  const checkAnswer = () => {
    if (!activeQuiz || selectedAnswer === null || answerChecked) return
    const q = stageQuestions(activeQuiz, quizStage)[quizIndex]
    if (!q) return
    const correct = selectedAnswer === q.answer
    if (correct) setQuizScore((score) => score + 1)
    setQuizLog((log) => [...log, { id: q.id, chosen: selectedAnswer, correct, concept: q.concept }])
    setAnswerChecked(true)
  }

  const nextQuestion = () => {
    if (!activeQuiz || !answerChecked) return
    const questions = stageQuestions(activeQuiz, quizStage)
    if (quizIndex < questions.length - 1) {
      setQuizIndex((index) => index + 1)
      setSelectedAnswer(null)
      setAnswerChecked(false)
      return
    }

    finishStage(questions.length)
  }

  // Ends the stage with the questions answered so far. Unanswered questions are not counted as correct.
  const finishStage = (answeredCount: number) => {
    if (!activeQuiz) return
    const total = stageQuestions(activeQuiz, quizStage).length
    const lastWrong = [...quizLog].reverse().find((entry) => !entry.correct)?.id
    const concepts = conceptStats(quizLog)
    saveRecord({ topic: activeQuiz, kind: 'attempt', level: quizStage === 'normal' ? 1 : 2, correct: quizScore, answered: answeredCount, total, concepts, passed: quizScore === total && answeredCount === total, failedQuestion: lastWrong })
    setQuizAnswered(answeredCount)
    if (quizStage === 'normal') {
      const next = decideNextActivity({
        correct: quizScore,
        answered: answeredCount,
        log: quizLog,
        routePools: { easy: questionsFor(activeQuiz, 'easy'), hard: questionsFor(activeQuiz, 'hard') },
        questionById,
      })
      setDecision(next)
      setAdaptivePath(next.route)
      setQuizView('recommendation')
    } else {
      setQuizView('evaluation')
    }
  }

  // Real progress, worked out from the saved records.
  const skillsLive = skills.map((skill) => ({ ...skill, ...topicStatus(quizRecords, skill.title) }))
  const overall = Math.round(skillsLive.reduce((sum, skill) => sum + skill.progress, 0) / skillsLive.length)
  const levelsPassed = skills.reduce((count, skill) => { const status = topicStatus(quizRecords, skill.title); return count + (status.level1Passed ? 1 : 0) + (status.level2Passed ? 1 : 0) }, 0)
  const nextTopic = [...skillsLive].sort((x, y) => (Number(x.level2Passed) * 2 + Number(x.level1Passed)) - (Number(y.level2Passed) * 2 + Number(y.level1Passed)) || x.progress - y.progress)[0]
  // The certificate is earned when both stages of all six lessons are complete.
  const certTopics = skillsLive.map((skill) => ({ title: skill.title, siTitle: skill.siTitle, icon: skill.icon, done: skill.level1Passed && skill.level2Passed, level1: skill.level1Passed ? { correct: skill.bestLevel1, answered: skill.answered1 } : null, level2: skill.level2Passed ? { correct: skill.bestLevel2, answered: skill.answered2 } : null }))
  const guidance = buildGuidance(skills.map((skill) => skill.title), quizRecords, labAttempts, (id) => questionBank.find((question) => question.id === id)?.concept)
  const lessonsDone = certTopics.filter((topic) => topic.done).length
  const certEarned = lessonsDone === skills.length
  const certIssuedAt = certEarned ? new Date(Math.max(...quizRecords.filter((record) => record.kind === 'attempt' && record.total === 15).map((record) => new Date(record.at).getTime()))) : new Date()
  const labsCorrect = labAttempts.filter((attempt) => attempt.score === 100).length

  // Streak, longest streak and this week's calendar come from the days the learner really practised.
  const activeDays = new Set<number>([...quizRecords.map((record) => dayIndex(record.at)), ...labAttempts.map((attempt) => dayIndex(attempt.at))])
  const todayIdx = dayIndex(new Date())
  let streak = 0
  for (let day = activeDays.has(todayIdx) ? todayIdx : todayIdx - 1; activeDays.has(day); day--) streak++
  const sortedDays = [...activeDays].sort((x, y) => x - y)
  let longestStreak = 0, run = 0
  sortedDays.forEach((day, index) => { run = index > 0 && day === sortedDays[index - 1] + 1 ? run + 1 : 1; longestStreak = Math.max(longestStreak, run) })
  const mondayIdx = todayIdx - ((new Date().getDay() + 6) % 7)
  const weekDays = Array.from({ length: 7 }, (_, index) => ({ on: activeDays.has(mondayIdx + index), today: mondayIdx + index === todayIdx }))

  // Concepts the learner last missed per topic, and a merged activity feed.
  const missedConcepts = skills.flatMap((skill) => {
    const last = [...quizRecords].reverse().find((record) => record.topic === skill.title && record.kind === 'attempt' && record.total === 15)
    const question = last?.failedQuestion ? questionBank.find((item) => item.id === last.failedQuestion) : undefined
    return question ? [{ skill, concept: conceptLabels[question.concept] ?? { en: question.concept, si: question.concept } }] : []
  })
  const activity = [
    ...quizRecords.filter((record) => record.kind === 'attempt' && record.total === 15).map((record) => ({ at: record.at, topic: record.topic, good: record.correct / record.total >= 0.7, en: `${record.level === 1 ? 'Normal-level check' : 'Adaptive practice'} · ${record.correct}/${record.total}`, si: `${record.level === 1 ? 'සාමාන්‍ය මට්ටමේ පරීක්ෂාව' : 'අනුවර්තී පුහුණුව'} · ${record.correct}/${record.total}` })),
    ...labAttempts.map((attempt) => ({ at: attempt.at, topic: attempt.topic, good: attempt.score === 100, en: `Practice lab · ${attempt.score === 100 ? 'correct' : 'try again'}`, si: `පුහුණු විද්‍යාගාරය · ${attempt.score === 100 ? 'නිවැරදියි' : 'නැවත උත්සාහ කරන්න'}` })),
  ].sort((x, y) => new Date(y.at).getTime() - new Date(x.at).getTime()).slice(0, 6)


  const si = language === 'සිං'
  const t = (en: string, sinhala: string) => (si ? sinhala : en)
  const initials = (profileName.trim().slice(0, 2) || 'CS').toUpperCase()
  const hour = new Date().getHours()
  const greeting = hour < 12 ? t('Good morning', 'සුභ උදෑසනක්') : hour < 17 ? t('Good afternoon', 'සුභ දහවලක්') : t('Good evening', 'සුභ සන්ධ්‍යාවක්')
  const todayLabel = new Date().toLocaleDateString(si ? 'si-LK' : 'en-LK', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const streakDays = streak
  const weekLabels = si ? ['සඳු', 'අඟ', 'බදා', 'බ්‍රහ', 'සිකු', 'සෙන', 'ඉරි'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const ranks = [
    { min: 0, en: 'Curious Learner', si: 'කුතුහලී ඉගෙනුම්ලාභියා' },
    { min: 2, en: 'Safe Explorer', si: 'ආරක්ෂිත ගවේෂකයා' },
    { min: 5, en: 'Web Guardian', si: 'වෙබ් ආරක්ෂකයා' },
    { min: 9, en: 'Cyber Hero', si: 'සයිබර් වීරයා' },
  ]
  const rankIndex = ranks.reduce((best, rank, index) => (levelsPassed >= rank.min ? index : best), 0)
  const rank = ranks[rankIndex]
  const nextRank = ranks[rankIndex + 1]
  const rankPercent = nextRank ? Math.round(((levelsPassed - rank.min) / (nextRank.min - rank.min)) * 100) : 100
  const tips = [
    { en: 'Your bank will never ask for your OTP. Not by SMS, a phone call or WhatsApp.', si: 'ඔබේ බැංකුව කිසිවිටෙක OTP ඉල්ලන්නේ නැහැ. SMS, ඇමතුම් හෝ WhatsApp මගින් නොවේ.' },
    { en: 'A prize that asks you to pay first is not a prize. Real winners never pay a "fee".', si: 'මුලින් ගෙවන්න කියන ත්‍යාගයක් ත්‍යාගයක් නොවේ. සැබෑ ජයග්‍රාහකයන් කිසිදා "ගාස්තුවක්" ගෙවන්නේ නැහැ.' },
    { en: 'A "cousin" texting from a new number? Call their old number before you send any money.', si: 'අලුත් අංකයකින් "ඥාතියෙක්" පණිවිඩ එවනවාද? මුදල් යවන්න පෙර එයාගේ පරණ අංකයට අමතන්න.' },
    { en: 'Check the web address before you tap. bank.lk.login-alert.net is not bank.lk.', si: 'ක්ලික් කිරීමට පෙර වෙබ් ලිපිනය බලන්න. bank.lk.login-alert.net යනු bank.lk නොවේ.' },
  ]
  const tip = tips[tipIndex % tips.length]
  const badges = [
    { icon: Rocket, en: 'First step', si: 'පළමු පියවර', bEn: 'Pass your first stage', bSi: 'පළමු අදියර සම්පූර්ණ කරන්න', on: levelsPassed >= 1 },
    { icon: Flame, en: 'On a roll', si: 'නොකඩවා', bEn: 'Learn 3 days in a row', bSi: 'දින 3ක් පිට පිට ඉගෙනගන්න', on: longestStreak >= 3 },
    { icon: Medal, en: 'Lab hero', si: 'විද්‍යාගාර වීරයා', bEn: 'Answer 5 lab scenarios correctly', bSi: 'පුහුණු අවස්ථා 5ක් නිවැරදිව පිළිතුරු දෙන්න', on: labsCorrect >= 5 },
    { icon: Trophy, en: 'All-rounder', si: 'සර්වාංග දක්ෂයා', bEn: 'Pass 6 stages', bSi: 'අදියර 6ක් සම්පූර්ණ කරන්න', on: levelsPassed >= 6 },
  ]
  const goTo = (label: string) => { setActiveNav(label); setProfileOpen(false); if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const topicStatusLabel = (skill: { level1Passed: boolean; level2Passed: boolean }) => skill.level2Passed ? t('Completed', 'සම්පූර්ණයි') : skill.level1Passed ? t('Continue to level 2', '2 වන මට්ටමට යන්න') : t('Start learning', 'ඉගෙනීම අරඹන්න')
  const stopIcon = (topic: string) => skills.find((item) => item.title === topic)?.icon ?? ShieldCheck

  return (
    <div lang={si ? 'si' : 'en'} className={`sl-app ${darkMode ? 'cybersafe-dark' : ''}`}>
      <div className="sl-shell">
        <aside className="sl-side">
          <svg className="sl-lotus-deco" viewBox="0 0 120 90" fill="none" stroke="#e3b04b" strokeWidth="1.4" aria-hidden="true"><path d="M60 8C46 26 46 54 60 74C74 54 74 26 60 8Z" /><path d="M60 74C34 66 18 46 20 24C40 28 54 48 60 74Z" /><path d="M60 74C86 66 102 46 100 24C80 28 66 48 60 74Z" /><path d="M60 74C28 76 8 64 2 46C24 44 46 56 60 74Z" /><path d="M60 74C92 76 112 64 118 46C96 44 74 56 60 74Z" /></svg>
          <div className="sl-brand">
            <span className="sl-brand-mark"><ShieldCheck className="size-5" /></span>
            <div><b>CyberSafe</b><small>Sri Lanka</small></div>
          </div>
          <nav className="sl-nav" aria-label="Main navigation">
            {navItems.map((item) => {
              const Icon = item.icon
              return <button key={item.label} onClick={() => goTo(item.label)} aria-current={activeNav === item.label ? 'page' : undefined}><span className="ico"><Icon className="size-[18px]" /></span>{si ? item.siLabel : item.label}</button>
            })}
          </nav>
          <div className="sl-rank">
            <div className="sl-rank-head"><span className="sl-rank-badge"><GraduationCap className="size-5" /></span><div><small>{t('Your rank', 'ඔබේ ශ්‍රේණිය')}</small><b>{si ? rank.si : rank.en}</b></div></div>
            <div className="bar"><i style={{ width: `${rankPercent}%` }} /></div>
            <p>{nextRank ? t(`${nextRank.min - levelsPassed} more stages to ${nextRank.en}`, `${si ? nextRank.si : nextRank.en} වීමට තව අදියර ${nextRank.min - levelsPassed}ක්`) : t('Top rank reached. Well done!', 'ඉහළම ශ්‍රේණියට පැමිණියා. සුබ පැතුම්!')}</p>
          </div>
          <div className="sl-help">
            <span className="ico"><CircleHelp className="size-[18px]" /></span>
            <b>{t('Need a little help?', 'උදව්වක් ඕනෙද?')}</b>
            <p>{t('Ask our safe learning assistant.', 'අපේ ආරක්ෂිත ඉගෙනුම් සහායකයාගෙන් අසන්න.')}</p>
            <button onClick={() => setChatOpen(true)}>{t('Open assistant', 'සහායක විවෘත කරන්න')} <ArrowRight className="size-3.5" /></button>
          </div>
          <p className="sl-foot">CyberSafe v1.0 · {t('Learning edition', 'ඉගෙනුම් සංස්කරණය')}</p>
        </aside>

        <main className="sl-main" data-view={activeNav}>
          <header className="sl-top">
            <div className="mobile-brand"><span className="sl-brand-mark"><ShieldCheck className="size-[18px]" /></span>CyberSafe</div>
            <div className="today"><span className="live" />{t('Your learning space is ready', 'ඔබේ ඉගෙනුම් අවකාශය සූදානම්')}</div>
            <div className="actions">
              <span className="sl-chip-btn sl-streak-pill" title={t('Learning streak', 'ඉගෙනුම් අඛණ්ඩතාව')}><Flame className="size-4" />{streakDays}</span>
              <button className="sl-chip-btn" onClick={() => setDarkMode(!darkMode)} aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'} title={darkMode ? 'Light theme' : 'Dark theme'}>{darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}</button>
              <button className="sl-chip-btn" onClick={() => setLanguage(language === 'EN' ? 'සිං' : 'EN')} aria-label="Change language"><Languages className="size-4" />{language}</button>
              <button className="sl-avatar" onClick={() => setProfileOpen(!profileOpen)} aria-label="Open user profile">{initials}</button>
              {profileOpen && <div className="sl-profile">
                <div className="who"><span className="sl-avatar">{initials}</span><div><p>{profileName}</p><small>{dataState === 'guest' ? t('Preview mode · not signed in', 'පෙරදසුන් ප්‍රකාරය') : profileEmail}</small></div></div>
                <label>{t('Display name', 'පෙන්වන නම')}<input value={profileName} onChange={(event) => setProfileName(event.target.value)} /></label>
                {profileMessage && <p className="msg" role="status">{profileMessage}</p>}
                <button className="save" onClick={saveProfile}>{t('Save profile', 'පැතිකඩ සුරකින්න')}</button>
                <button className="out" onClick={logout}><LogOut className="size-3.5" />{t('Log out', 'පිටවෙන්න')}</button>
              </div>}
            </div>
          </header>

          <div className="sl-page">
            {dataState === 'guest' && <div className="sl-banner" role="status"><Info className="size-5 shrink-0" /><p>{t('You are in preview mode, so your scores are not saved. Sign in to keep your progress.', 'ඔබ පෙරදසුන් ප්‍රකාරයේ සිටින නිසා ලකුණු සුරැකෙන්නේ නැහැ. ප්‍රගතිය රැකගැනීමට පිවිසෙන්න.')}</p><button onClick={() => onLogout?.()}>{t('Sign in', 'පිවිසෙන්න')}</button></div>}
            {dataState === 'offline' && <div className="sl-banner warn" role="alert"><Info className="size-5 shrink-0" /><p>{t('Could not reach the CyberSafe server, so your saved progress is not shown.', 'CyberSafe සේවාදායකය වෙත ළඟා විය නොහැකි නිසා ඔබේ සුරැකි ප්‍රගතිය පෙන්වන්නේ නැහැ.')}</p><button onClick={loadData}><RefreshCw className="size-3.5" />{t('Retry', 'නැවත උත්සාහ කරන්න')}</button></div>}
            <div key={activeNav} className="sl-view">
              {activeNav === 'My learning' && <>
                <section className="sl-hero">
                  <div className="sl-hero-copy">
                    <span className="sl-hero-date"><CalendarDays className="size-3.5" />{greeting} · {todayLabel}</span>
                    <h1>{t('Ayubowan,', 'ආයුබෝවන්,')} <em>{profileName}.</em></h1>
                    <p className="lead">{translate("Small steps make a safer digital life. Let's continue building your confidence today.", si)}</p>
                    <div className="sl-hero-actions">
                      <button className="sl-btn gold shine" onClick={() => goTo('Practice lab')}><Play className="size-4 fill-current" />{translate('Start practice', si)}<ArrowRight className="size-4" /></button>
                      <button className="sl-btn ghost" onClick={() => setChatOpen(true)}><MessageCircle className="size-4" />{translate('Ask CyberSafe', si)}</button>
                    </div>
                  </div>
                  <div className="sl-hero-art" aria-hidden="true">
                    <div className="photo" />
                    <span className="sl-float f1"><span className="dot"><ShieldCheck className="size-4" /></span>{t('Stay safe online', 'අන්තර්ජාලයේ ආරක්ෂිතව')}</span>
                    <span className="sl-float f2"><span className="dot"><Check className="size-4" /></span>{t('Think, then tap', 'සිතා, ඉන්පසු ක්ලික් කරන්න')}</span>
                  </div>
                </section>

                <section className="sl-stats">
                  <div className="sl-card lift sl-rise" style={{ '--i': 1 } as CSSProperties}>
                    <div className="sl-stat-title">{translate('Your learning streak', si)}<span className="ico"><Flame className="size-[18px]" /></span></div>
                    <p className="sl-stat-num">{streakDays}<small>{translate('days', si)}</small></p>
                    <div className="sl-week">{weekLabels.map((label, index) => <div key={index}>{label}<span className={`${weekDays[index].on ? 'on' : ''} ${weekDays[index].today ? 'today' : ''}`} style={{ '--i': index } as CSSProperties}>{weekDays[index].on ? <Check className="size-4" /> : null}</span></div>)}</div>
                  </div>
                  <div className="sl-card lift sl-rise" style={{ '--i': 2 } as CSSProperties}>
                    <div className="sl-stat-title">{translate('overall confidence', si)}<span className="ico"><TrendingUp className="size-[18px]" /></span></div>
                    <div className="sl-ring-row"><Ring id="home" value={overall} /><p>{levelsPassed === 0 ? t('Finish your first stage to start building confidence.', 'විශ්වාසය ගොඩනගන්න පළමු අදියර සම්පූර්ණ කරන්න.') : t(`${levelsPassed} of ${skills.length * 2} stages done. Keep going!`, `අදියර ${skills.length * 2}න් ${levelsPassed}ක් සම්පූර්ණයි. දිගටම යන්න!`)}</p></div>
                  </div>
                  <div className="sl-card lift sl-rise" style={{ '--i': 3 } as CSSProperties}>
                    <div className="sl-stat-title">{t('Stages completed', 'සම්පූර්ණ කළ අදියර')}<span className="ico"><Star className="size-[18px]" /></span></div>
                    <p className="sl-stat-num">{levelsPassed}<small>/ {skills.length * 2}</small></p>
                    <div className="sl-stars">{Array.from({ length: skills.length * 2 }).map((_, index) => <Star key={index} className={`size-[18px] ${index < levelsPassed ? 'on' : ''}`} style={{ '--i': index } as CSSProperties} />)}</div>
                  </div>
                </section>

                <section className="sl-section">
                  <div className="sl-sec-head"><div><p className="sl-eyebrow"><Compass className="size-3.5" />{t('Your learning trail', 'ඔබේ ඉගෙනුම් ගමන')}</p><h2 className="sl-h2">{translate('Six skills for safer days', si)}</h2></div><span className="sl-pill"><BookOpen className="size-3.5" />{t('Tap a skill to begin', 'ආරම්භ කිරීමට කුසලතාවක් තෝරන්න')}</span></div>
                  <div className="sl-trail">
                    {skillsLive.map((skill, index) => {
                      const Icon = skill.icon
                      return <article key={skill.title} className="sl-card lift sl-stop" style={{ '--i': index } as CSSProperties} onClick={() => openQuiz(skill.title)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') openQuiz(skill.title) }} role="button" tabIndex={0}>
                        <div className="banner"><span className="ico"><Icon className="size-6" /></span><span className="place"><Check className="size-3" />{(skill.level1Passed ? 1 : 0) + (skill.level2Passed ? 1 : 0)}/2 {t('stages', 'අදියර')}</span></div>
                        <div className="body">
                          <h3>{si ? skill.siTitle : skill.title}</h3>
                          <p>{si ? skill.siSubtitle : skill.subtitle}</p>
                          <div className="meta"><span>{t('Confidence', 'විශ්වාසය')}</span><b>{skill.progress}%</b></div>
                          <div className="sl-track"><i style={{ width: `${skill.progress}%`, animationDelay: `${0.3 + index * 0.08}s` }} /></div>
                          <div className="sl-levels"><span className={`sl-lv ${skill.level1Passed ? 'done' : ''}`}>{skill.level1Passed ? <Check className="size-3" /> : <Target className="size-3" />}{t('Level 1', '1 මට්ටම')}</span><span className={`sl-lv ${skill.level2Passed ? 'done' : ''}`}>{skill.level2Passed ? <Check className="size-3" /> : <Target className="size-3" />}{t('Level 2', '2 මට්ටම')}</span><span className="sl-go">{topicStatusLabel(skill)}<ArrowRight className="size-4" /></span></div>
                        </div>
                      </article>
                    })}
                  </div>
                </section>

                <section className="sl-duo">
                  <div className="sl-card sl-rise" style={{ '--i': 1 } as CSSProperties}>
                    <p className="sl-eyebrow"><BookOpen className="size-3.5" />{translate('Continue learning', si)}</p>
                    <h2 className="sl-h2">{translate('Your next lesson', si)}</h2>
                    <div className="sl-continue">
                      <span className="ico">{(() => { const Icon = nextTopic.icon; return <Icon className="size-6" /> })()}</span>
                      <div className="min-w-0 flex-1"><h3>{si ? nextTopic.siTitle : nextTopic.title}</h3><small>{topicStatusLabel(nextTopic)} · {nextTopic.progress}%</small><div className="sl-track mt-2"><i style={{ width: `${nextTopic.progress}%` }} /></div></div>
                      <button className="sl-round" onClick={() => openQuiz(nextTopic.title)} aria-label={t('Open lesson', 'පාඩම විවෘත කරන්න')}><ChevronRight className="size-5" /></button>
                    </div>
                  </div>
                  <div className="sl-card sl-tip sl-rise" style={{ '--i': 2 } as CSSProperties}>
                    <p className="sl-eyebrow"><Lightbulb className="size-3.5" />{t('Safety tip of the day', 'අද දවසේ ආරක්ෂණ ඉඟිය')}</p>
                    <h3>{t('Did you know?', 'ඔබ දන්නවාද?')}</h3>
                    <p key={tipIndex}>{si ? tip.si : tip.en}</p>
                    <div className="tip-dots">{tips.map((_, index) => <button key={index} aria-label={`Tip ${index + 1}`} aria-current={index === tipIndex % tips.length} onClick={() => setTipIndex(index)} />)}</div>
                  </div>
                </section>

                <section className="sl-card sl-checker sl-section">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><p className="sl-eyebrow"><ShieldCheck className="size-3.5" />{t('Scam detection check', 'වංචා හඳුනාගැනීමේ පරීක්ෂාව')}</p><h2 className="sl-h2">{t('Pause before you trust a message.', 'පණිවිඩයක් විශ්වාස කිරීමට පෙර නවතින්න.')}</h2><p className="sl-sub">{t('Paste an SMS, email, or social message and the trained model will flag suspicious patterns.', 'SMS, ඊමේල් හෝ සමාජ මාධ්‍ය පණිවිඩයක් මෙහි අලවන්න. අපගේ මාදිලිය සැක සහිත රටා හඳුනාගනී.')}</p></div>
                    <span className="sl-pill"><Bot className="size-3.5" />{t('ML safety tool', 'ML ආරක්ෂණ මෙවලම')}</span>
                  </div>
                  <div className={`sl-scanline ${scamLoading ? 'busy' : ''}`}><textarea value={scamText} onChange={(event) => { setScamText(event.target.value); setScamResult(null); setScamError('') }} placeholder={t('Example: Your account will close today. Click this link and share your OTP.', 'උදාහරණය: ඔබේ ගිණුම අද වසා දමනු ඇත. මෙම සබැඳිය ක්ලික් කර ඔබේ OTP එක දෙන්න.')} aria-label="Message to check for scams" /></div>
                  <div className="row">
                    <button className="sl-btn wine" onClick={checkScamMessage} disabled={scamLoading || scamText.trim().length < 5}><Search className="size-4" />{scamLoading ? t('Checking message...', 'පරීක්ෂා කරමින්...') : t('Check message', 'පණිවිඩය පරීක්ෂා කරන්න')}</button>
                    {scamError && <p role="alert" className="sl-err">{scamError}</p>}
                    {scamResult && <p role="status" className={`sl-result ${scamResult.label === 'scam' ? 'bad' : 'good'}`}>{scamResult.label === 'scam' ? <TriangleAlert className="size-4" /> : <Check className="size-4" />}{scamResult.label === 'scam' ? t('Likely scam', 'වංචාවක් විය හැක') : t('Looks safer', 'ආරක්ෂිත ලෙස පෙනේ')}{scamResult.confidence !== null ? ` · ${scamResult.confidence}%` : ''}</p>}
                  </div>
                </section>

                <div className="sl-alerts" aria-label={t('Common scams in Sri Lanka', 'ශ්‍රී ලංකාවේ පොදු වංචා')}>
                  <span className="label"><Siren className="size-4" />{t('Scam watch', 'වංචා අනතුරු ඇඟවීම')}</span>
                  <div className="lane"><div className="move">{[0, 1].map((copy) => <div key={copy} aria-hidden={copy === 1}>{ticker.map(([en, sinhala]) => <span key={en} className="flex items-center gap-8"><span>{si ? sinhala : en}</span><i>◆</i></span>)}</div>)}</div></div>
                </div>

                <section className="sl-card sl-cert-card sl-section">
                  <span className="ico"><Award className="size-7" /></span>
                  <div className="info">
                    <p className="sl-eyebrow"><Award className="size-3.5" />{t('Certificate', 'සහතිකපත්‍රය')}</p>
                    <h2 className="sl-h2">{certEarned ? t('Your certificate is ready!', 'ඔබේ සහතිකපත්‍රය සූදානම්!') : t('Complete all six lessons to earn it', 'ලබාගැනීමට පාඩම් හයම සම්පූර්ණ කරන්න')}</h2>
                    <p className="sl-sub">{t(`${lessonsDone} of ${skills.length} lessons completed`, `පාඩම් ${skills.length}න් ${lessonsDone}ක් සම්පූර්ණයි`)}</p>
                    <div className="sl-track mt-3"><i style={{ width: `${(lessonsDone / skills.length) * 100}%` }} /></div>
                  </div>
                  {/* TEMPORARY: always-on preview button. Remove once certificates are issued only on completion. */}
                  <button className="sl-btn gold shine" onClick={() => setCertOpen(true)}><Award className="size-4" />{certEarned ? t('View certificate', 'සහතිකපත්‍රය බලන්න') : t('Preview certificate', 'සහතිකපත්‍රය පෙරදසුන')}</button>
                </section>

                <section className="sl-section">
                  <div className="sl-sec-head"><div><p className="sl-eyebrow"><Trophy className="size-3.5" />{t('Achievements', 'ජයග්‍රහණ')}</p><h2 className="sl-h2">{t('Collect your badges', 'ඔබේ ලාංඡන එකතු කරන්න')}</h2></div></div>
                  <div className="sl-badges">{badges.map((badge, index) => { const Icon = badge.icon; return <div key={badge.en} className={`sl-card sl-badge ${badge.on ? 'on' : ''}`} style={{ '--i': index } as CSSProperties}><span className="medal">{badge.on ? <Icon className="size-7" /> : <LockKeyhole className="size-6" />}</span><b>{si ? badge.si : badge.en}</b><small>{si ? badge.bSi : badge.bEn}</small></div> })}</div>
                </section>
              </>}

              {activeNav === 'Practice lab' && (() => {
                const lang = currentLanguage(language)
                const other = lang === 'si' ? 'en' : 'si'
                const q = labQuestion
                const topicAttempts = labAttempts.filter((attempt) => attempt.topic === labTopic)
                const topicCorrect = topicAttempts.filter((attempt) => attempt.score === 100).length
                const wasRight = labChecked && q !== undefined && labChoice === q.answer
                const concept = q ? (conceptLabels[q.concept] ?? { en: q.concept, si: q.concept })[lang] : ''
                return <>
                  <section className="sl-hero">
                    <div className="sl-hero-copy">
                      <span className="sl-hero-date"><FlaskConical className="size-3.5" />{t('Practice lab', 'පුහුණු විද්‍යාගාරය')}</span>
                      <h1>{t('Learn by making safer choices.', 'ආරක්ෂිත තීරණ ගැනීමෙන් ඉගෙන ගන්න.')}</h1>
                      <p className="lead">{t('Work through realistic moments from everyday digital life. There is no penalty for getting it wrong.', 'එදිනෙදා ඩිජිටල් ජීවිතයේ සැබෑ අවස්ථා හරහා පුහුණු වන්න. වැරදුණත් කිසිම දඩුවමක් නැහැ.')}</p>
                    </div>
                    <div className="sl-hero-art" aria-hidden="true"><div className="photo" /><span className="sl-float f1"><span className="dot"><Target className="size-4" /></span>{t(`${labAttempts.length} scenarios tried`, `අවස්ථා ${labAttempts.length}ක් උත්සාහ කළා`)}</span></div>
                  </section>
                  <div className="sl-lab">
                    <div className="sl-card"><p className="sl-eyebrow">{t('Choose a topic', 'මාතෘකාවක් තෝරන්න')}</p><div className="sl-topic-list">{skills.map((skill) => { const Icon = skill.icon; const count = labAttempts.filter((attempt) => attempt.topic === skill.title).length; return <button key={skill.title} aria-pressed={labTopic === skill.title} onClick={() => chooseLabTopic(skill.title)} className="sl-topic-btn"><span className="ico"><Icon className="size-[18px]" /></span><span className="flex-1">{si ? skill.siTitle : skill.title}</span>{count > 0 && <span className="sl-pill">{count}</span>}</button> })}</div></div>
                    {q && <div key={q.id} className="sl-card sl-rise">
                      <div className="flex items-center justify-between gap-4"><div><p className="sl-eyebrow">{t('Scenario practice', 'අවස්ථා පුහුණුව')}</p><h2 className="sl-h2">{concept}</h2></div><span className="sl-pill"><Clock3 className="size-3.5" />{(labPos % labQueue.length) + 1} / {labQueue.length}</span></div>
                      <div className="sl-scene"><p>{q.prompt[lang]}</p><p style={{ margin: '0.4rem 0 0', fontSize: 13, fontWeight: 500, color: 'var(--faint)' }}>{q.prompt[other]}</p></div>
                      <div className="sl-options">{q.options.map((option, index) => {
                        const state = !labChecked ? (labChoice === index ? 'sel' : '') : index === q.answer ? 'sel' : labChoice === index ? 'miss' : ''
                        return <button key={`${q.id}-${index}`} disabled={labChecked} onClick={() => setLabChoice(index)} className={`sl-option ${state}`}><span className="key">{String.fromCharCode(65 + index)}</span><span><span className="block">{option[lang]}</span><span className="block" style={{ fontSize: 12, opacity: 0.75, fontWeight: 500 }}>{option[other]}</span></span></button>
                      })}</div>
                      {labChecked && (wasRight
                        ? <div className="sl-win" role="status"><PartyPopper className="size-6" /><div><b>{t('Great choice. You handled this situation safely.', 'විශිෂ්ට තේරීමක්! ඔබ මෙම අවස්ථාව ආරක්ෂිතව හැසිරවූවා.')}</b><p style={{ margin: '0.35rem 0 0', fontWeight: 500, fontSize: 14 }}>{q.explanation[lang]}</p><p style={{ margin: '0.2rem 0 0', fontWeight: 500, fontSize: 12.5, opacity: 0.8 }}>{q.explanation[other]}</p></div></div>
                        : <div className="sl-miss-note" role="status"><b>{t('Not quite. Here is the safer choice:', 'තවම නැහැ. වඩා ආරක්ෂිත පිළිතුර:')}</b> {q.options[q.answer][lang]}<p style={{ margin: '0.4rem 0 0', fontWeight: 500 }}>{q.explanation[lang]}</p><p style={{ margin: '0.2rem 0 0', fontWeight: 500, fontSize: 12.5, opacity: 0.85 }}>{q.explanation[other]}</p></div>)}
                      {labNotice && <p className="sl-err" role="alert" style={{ marginTop: '0.8rem' }}>{labNotice}</p>}
                      {!labChecked
                        ? <button className="sl-btn wine mt-5" onClick={checkLab} disabled={labChoice === null}>{t('Check my choice', 'මගේ තේරීම පරීක්ෂා කරන්න')}<ArrowRight className="size-4" /></button>
                        : <button className="sl-btn gold shine mt-5" onClick={nextLab}>{t('Next scenario', 'ඊළඟ අවස්ථාව')}<ArrowRight className="size-4" /></button>}
                    </div>}
                  </div>
                  <section className="sl-stats">
                    <div className="sl-card"><div className="sl-stat-title">{t('Scenarios tried', 'උත්සාහ කළ අවස්ථා')}<span className="ico"><FlaskConical className="size-[18px]" /></span></div><p className="sl-stat-num">{topicAttempts.length}<small>{si ? skills.find((item) => item.title === labTopic)?.siTitle : labTopic}</small></p></div>
                    <div className="sl-card"><div className="sl-stat-title">{t('Correct', 'නිවැරදි')}<span className="ico"><Check className="size-[18px]" /></span></div><p className="sl-stat-num">{topicCorrect}<small>/ {topicAttempts.length}</small></p></div>
                    <div className="sl-card"><div className="sl-stat-title">{t('All labs', 'සියලු පුහුණු')}<span className="ico"><Trophy className="size-[18px]" /></span></div><p className="sl-stat-num">{labAttempts.length ? Math.round((labsCorrect / labAttempts.length) * 100) : 0}<small>% {t('correct', 'නිවැරදි')}</small></p></div>
                  </section>
                </>
              })()}

              {activeNav === 'Progress' && <>
                <section className="mt-6">
                  <p className="sl-eyebrow"><TrendingUp className="size-3.5" />{translate('Your progress', si)}</p>
                  <h1 className="sl-h2" style={{ fontSize: 'clamp(1.8rem, 1.2rem + 2vw, 2.6rem)' }}>{t('See how your confidence grows.', 'ඔබේ විශ්වාසය වැඩෙන හැටි බලන්න.')}</h1>
                  <p className="sl-sub">{t('Every lesson and lab adds up. Keep practicing the topics that feel less familiar.', 'සෑම පාඩමක්ම සහ පුහුණුවක්ම ඔබට ශක්තියක්. අඩුවෙන් හුරු මාතෘකා දිගටම පුහුණු වන්න.')}</p>
                </section>
                <div className="sl-prog-grid">
                  <div className="sl-card sl-big-ring sl-rise"><Ring id="big" value={overall} size={170} stroke={14} /><h3>{si ? rank.si : rank.en}</h3><p>{t(`${levelsPassed} of ${skills.length * 2} stages completed`, `අදියර ${skills.length * 2}න් ${levelsPassed}ක් සම්පූර්ණයි`)}</p><p style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#f2c466' }}><Flame className="size-4" />{t(`${streakDays}-day streak · best ${longestStreak} days`, `දින ${streakDays}ක අඛණ්ඩතාව · හොඳම දින ${longestStreak}`)}</p></div>
                  <div className="sl-card sl-rise" style={{ '--i': 1 } as CSSProperties}>
                    <h2 className="sl-h2" style={{ fontSize: '1.3rem' }}>{t('Topic confidence', 'මාතෘකා අනුව විශ්වාසය')}</h2>
                    <div className="mt-3">{skillsLive.map((skill, index) => { const Icon = skill.icon; const labs = labAttempts.filter((attempt) => attempt.topic === skill.title).length; return <div key={skill.title} className="sl-topic-row" style={{ '--i': index } as CSSProperties}><span className="ico"><Icon className="size-5" /></span><div><div className="top"><span>{si ? skill.siTitle : skill.title}</span><span>{skill.progress}%</span></div><div className="sl-track"><i style={{ width: `${skill.progress}%`, animationDelay: `${0.3 + index * 0.08}s` }} /></div><p className="sl-row-meta">{t('Level 1', '1 මට්ටම')} {skill.level1Passed ? `${skill.bestLevel1}/${skill.answered1}` : '—'} · {t('Level 2', '2 මට්ටම')} {skill.level2Passed ? `${skill.bestLevel2}/${skill.answered2}` : '—'} · {t('Labs', 'පුහුණු')} {labs}</p></div></div> })}</div>
                    <div className="sl-focus"><Compass className="size-6 shrink-0" />{levelsPassed === 0 ? t(`Start with ${nextTopic.title} to build your first score.`, `ඔබේ පළමු ලකුණු ලබාගැනීමට ${nextTopic.siTitle} සමඟ ආරම්භ කරන්න.`) : t(`Focus on ${nextTopic.title} next.`, `ඊළඟට ${nextTopic.siTitle} කෙරෙහි අවධානය යොමු කරන්න.`)}</div>
                  </div>
                </div>
                <section className="sl-duo">
                  <div className="sl-card sl-rise">
                    <p className="sl-eyebrow"><Target className="size-3.5" />{t('Needs practice', 'පුහුණු විය යුතු දේ')}</p>
                    <h2 className="sl-h2" style={{ fontSize: '1.3rem' }}>{t('Concepts you last missed', 'ඔබ අවසන් වරට වැරදූ සංකල්ප')}</h2>
                    {missedConcepts.length ? <div className="sl-chips">{missedConcepts.map((item) => <button key={item.skill.title} className="sl-chip" onClick={() => openQuiz(item.skill.title)}><b>{si ? item.skill.siTitle : item.skill.title}</b>{item.concept[si ? 'si' : 'en']}<ChevronRight className="size-3.5" /></button>)}</div> : <p className="sl-sub">{t('Nothing to review yet. Finish a quiz and the concepts you missed will show up here.', 'තවම සමාලෝචනය කළ යුතු දෙයක් නැහැ. ප්‍රශ්නාවලියක් අවසන් කළ පසු වැරදූ සංකල්ප මෙහි පෙනේ.')}</p>}
                  </div>
                  <div className="sl-card sl-rise" style={{ '--i': 1 } as CSSProperties}>
                    <p className="sl-eyebrow"><Clock3 className="size-3.5" />{t('Recent activity', 'මෑත ක්‍රියාකාරකම්')}</p>
                    <h2 className="sl-h2" style={{ fontSize: '1.3rem' }}>{t('Your last sessions', 'ඔබේ අවසන් සැසි')}</h2>
                    {activity.length ? <ul className="sl-feed">{activity.map((item, index) => <li key={`${item.at}-${index}`}><span className={`dot ${item.good ? 'good' : ''}`}>{item.good ? <Check className="size-3.5" /> : <Target className="size-3.5" />}</span><div><b>{si ? skills.find((skill) => skill.title === item.topic)?.siTitle : item.topic}</b><small>{si ? item.si : item.en}</small></div><time>{new Date(item.at).toLocaleDateString(si ? 'si-LK' : 'en-LK', { day: 'numeric', month: 'short' })}</time></li>)}</ul> : <p className="sl-sub">{t('No activity yet. Your quizzes and practice will be listed here.', 'තවම ක්‍රියාකාරකම් නැහැ. ඔබේ ප්‍රශ්නාවලි සහ පුහුණු මෙහි ලැයිස්තුගත වේ.')}</p>}
                  </div>
                </section>
                <section className="sl-section"><div className="sl-sec-head"><div><p className="sl-eyebrow"><Trophy className="size-3.5" />{t('Achievements', 'ජයග්‍රහණ')}</p><h2 className="sl-h2">{t('Collect your badges', 'ඔබේ ලාංඡන එකතු කරන්න')}</h2></div></div><div className="sl-badges">{badges.map((badge, index) => { const Icon = badge.icon; return <div key={badge.en} className={`sl-card sl-badge ${badge.on ? 'on' : ''}`} style={{ '--i': index } as CSSProperties}><span className="medal">{badge.on ? <Icon className="size-7" /> : <LockKeyhole className="size-6" />}</span><b>{si ? badge.si : badge.en}</b><small>{si ? badge.bSi : badge.bEn}</small></div> })}</div></section>
              </>}
            </div>
          </div>
          <footer className="sl-footer">
            <span className="sl-brand-mark"><ShieldCheck className="size-[18px]" /></span>
            <div>
              <p className="name">CyberSafe {si ? 'ශ්‍රී ලංකා' : 'Sri Lanka'}</p>
              <p>© {new Date().getFullYear()} CyberSafe Sri Lanka. {t('All rights reserved.', 'සියලු හිමිකම් ඇවිරිණි.')}</p>
            </div>
            <p className="note">{t('For learning only. Never share passwords, OTPs or private details.', 'ඉගෙනීම සඳහා පමණි. මුරපද, OTP හෝ පෞද්ගලික තොරතුරු කිසිවිටෙක බෙදා නොගන්න.')}</p>
          </footer>
        </main>
      </div>

      <nav className="sl-tabbar" aria-label="Mobile navigation">
        {navItems.map((item) => { const Icon = item.icon; return <button key={item.label} onClick={() => goTo(item.label)} aria-current={activeNav === item.label ? 'page' : undefined}><Icon className="size-5" />{si ? item.siLabel : item.label}</button> })}
      </nav>

          {activeQuiz && (() => {
            const lang = currentLanguage(language)
            const otherLang = lang === 'si' ? 'en' : 'si'
            const questions = stageQuestions(activeQuiz, quizStage)
            const q = questions[quizIndex]
            const route = adaptivePath ?? 'easy'
            const label = (concept: string) => conceptLabels[concept] ?? { en: concept, si: concept }
            const feedback = decision ? explainDecision(decision, label) : null
            const practiceReason = quizStage !== 'normal' && q ? decision?.practice.find((item) => item.question.id === q.id)?.reason : undefined
            const intro = storyboards[activeQuiz]?.normal
            const skill = skills.find((item) => item.title === activeQuiz)
            const topicTitle = skill ? (lang === 'si' ? skill.siTitle : skill.title) : activeQuiz
            const stageTitle = quizStage === 'normal'
              ? (lang === 'si' ? 'සාමාන්‍ය මට්ටමේ පරීක්ෂාව' : 'Normal-level check')
              : quizStage === 'easy'
                ? (lang === 'si' ? 'සහාය පුහුණුව' : 'Support practice')
                : (lang === 'si' ? 'අභියෝගාත්මක පුහුණුව' : 'Challenge practice')
            const viewLabel = quizView === 'intro'
              ? (lang === 'si' ? 'හැඳින්වීමේ කථා පුවරුව' : 'Introduction storyboard')
              : quizView === 'quiz' ? stageTitle
                : quizView === 'recommendation'
                  ? (lang === 'si' ? 'ඔබට ගැළපෙන ඉගෙනුම් මාර්ගය' : 'Your adaptive learning path')
                  : quizView === 'lesson'
                    ? (lang === 'si' ? 'ඉගෙනුම් කථා පුවරුව' : 'Learning storyboard')
                    : (lang === 'si' ? 'පුහුණුව සහ පර්යේෂණ ඇගයීම' : 'Practice and research evaluation')
            const storyboard = quizView === 'lesson' ? storyboards[activeQuiz]?.[route] : intro
            const beginPracticeLabel = lang === 'si' ? '15 ප්‍රශ්න පුහුණුව ආරම්භ කරන්න' : 'Start the 15-question practice'
            return (
              <div className="cs-learning-dialog fixed inset-0 z-30 flex items-center justify-center bg-[#2a0710]/35 p-3 backdrop-blur-sm sm:p-4" role="dialog" aria-modal="true" aria-labelledby="quiz-title">
                <div className="cs-learning-card max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#e6dcdf] bg-white p-5 shadow-[0_24px_80px_rgba(42,7,16,0.32)] sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#7a1633]">{viewLabel}</p><h2 id="quiz-title" className="mt-1 text-2xl font-bold tracking-[-0.04em] text-[#2a0c14]">{topicTitle}</h2></div>
                    <button onClick={() => setActiveQuiz(null)} className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#f5e4e8] text-[#7a1633]" aria-label={lang === 'si' ? 'වසන්න' : 'Close lesson'}><X className="size-4" /></button>
                  </div>

                  {quizView === 'intro' && storyboard && <>
                    <div className="mt-5 rounded-2xl border border-[#e6dcdf] bg-[#faf3f4] p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">{lessonVideos[activeQuiz]?.normal && <video key={lessonVideos[activeQuiz]!.normal} src={lessonVideos[activeQuiz]!.normal} controls playsInline preload="metadata" className="mb-4 aspect-video w-full rounded-xl bg-black" aria-label={storyboard.title[lang]} />}
                      <span className="rounded-full bg-[#f5e4e8] px-3 py-1 text-[10px] font-bold text-[#7a1633]">{lessonVideos[activeQuiz]?.normal ? (lang === 'si' ? 'හැඳින්වීමේ වීඩියෝව' : 'Introduction video') : (lang === 'si' ? 'වීඩියෝ කථා පුවරුව · වීඩියෝවක් නොවේ' : 'Video storyboard · not a produced video')}</span><span className="text-[10px] font-semibold text-[#8a757b]">{storyboard.duration}</span></div>
                      <h3 className="mt-3 text-lg font-bold text-[#2a0c14]">{storyboard.title[lang]}</h3>
                      <p className="mt-1 text-sm leading-6 text-[#6b5a60]">{storyboard.objective[lang]}</p>
                      <div className="mt-4 grid gap-2">{storyboard.beats.map((beat, index) => <div key={index} className="flex gap-3 rounded-xl bg-white p-3"><span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#7a1633] text-[10px] font-bold text-[#f2c466]">{index + 1}</span><div><p className="text-[12px] leading-5 text-[#3d2a30]">{beat[lang]}</p><p className="mt-1 text-[11px] leading-5 text-[#8a757b]">{beat[otherLang]}</p></div></div>)}</div>
                    </div>
                    <p className="mt-3 text-[11px] leading-5 text-[#8a757b]">{lang === 'si' ? 'මෙම ප්‍රශ්න පුහුණුව සඳහා වන කෙටුම්පත් වේ. පර්යේෂණ භාවිතයට පෙර සිංහල භාෂා විශේෂඥ සමාලෝචනයක් සහ නියමු පරීක්ෂාවක් අවශ්‍යයි.' : 'These are draft teaching items. Fluent Sinhala review and pilot testing are required before research use.'}</p>
                    <Button onClick={startLevel1} className="mt-5 w-full rounded-md bg-[#7a1633] text-[#faf7f4] hover:bg-[#5e0f2a]">{lang === 'si' ? 'සාමාන්‍ය ප්‍රශ්න 15 ආරම්භ කරන්න' : 'Start 15 normal questions'} <ArrowRight data-icon="inline-end" /></Button>
                    {(() => { const last = lastNormalRecord(activeQuiz); return last ? <Button onClick={resumeAdaptive} variant="outline" className="mt-3 w-full rounded-md border-[#e3cdd3] bg-white text-[#7a1633]">{lang === 'si' ? `ඔබේ අවසන් ප්‍රතිඵලය ${last.correct}/${last.answered ?? 15} · අනුවර්තී පුහුණුවට යන්න` : `Last normal score ${last.correct}/${last.answered ?? 15} · continue to adaptive practice`} <ArrowRight data-icon="inline-end" /></Button> : null })()}
                  </>}

                  {quizView === 'quiz' && q && <>
                    <div className="mt-6 flex items-center justify-between text-[11px] font-semibold text-[#8a757b]"><span>{lang === 'si' ? `ප්‍රශ්නය ${quizIndex + 1} / ${questions.length}` : `Question ${quizIndex + 1} of ${questions.length}`}</span><span>{lang === 'si' ? `නිවැරදි ${quizScore}` : `${quizScore} correct`}</span></div>
                    <div className="mt-2 h-1.5 rounded-full bg-[#f0e6e9]"><div className="h-full rounded-full bg-[#7a1633] transition-all" style={{ width: `${((quizIndex + 1) / questions.length) * 100}%` }} /></div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2"><span className="flex flex-wrap gap-1.5"><span className="rounded-full bg-[#f5ecee] px-3 py-1 text-[10px] font-bold text-[#7a1633]">{label(q.concept)[lang]}</span>{practiceReason === 'weak-concept' && <span className="rounded-full bg-[#fff4df] px-3 py-1 text-[10px] font-bold text-[#795d20]">{lang === 'si' ? 'ඔබේ දුර්වල සංකල්පය' : 'Your focus concept'}</span>}{practiceReason === 'retry' && <span className="rounded-full bg-[#fff4df] px-3 py-1 text-[10px] font-bold text-[#795d20]">{lang === 'si' ? 'නැවත උත්සාහය' : 'Retry: missed earlier'}</span>}</span><span className="text-[10px] text-[#8a757b]">{lang === 'si' ? 'සෑම ප්‍රශ්නයකටම පිළිතුරු දී ප්‍රතිචාරය බලන්න.' : 'Answer each question to see feedback.'}</span></div>
                    <p className="mt-4 text-lg font-bold leading-7 text-[#3d2a30]">{q.prompt[lang]}</p><p className="mt-1 text-xs leading-5 text-[#8a757b]">{q.prompt[otherLang]}</p>
                    <div className="mt-5 flex flex-col gap-2">{q.options.map((option, index) => {
                      const state = !answerChecked ? (selectedAnswer === index ? 'selected' : 'idle') : index === q.answer ? 'right' : selectedAnswer === index ? 'wrong' : 'idle'
                      return <button key={`${q.id}-${index}`} disabled={answerChecked} onClick={() => setSelectedAnswer(index)} className={`rounded-xl border px-4 py-3 text-left transition-colors ${state === 'selected' || state === 'right' ? 'border-[#2fa595] bg-[#e3f4f0] text-[#16665a]' : state === 'wrong' ? 'border-[#eeb5ab] bg-[#fdeae6] text-[#b3341f]' : 'border-[#e6dcdf] bg-[#fdfaf9] text-[#6b5a60] hover:border-[#c995a4]'}`}><span className="block text-sm font-semibold">{option[lang]}</span><span className="mt-1 block text-[11px] leading-5 opacity-75">{option[otherLang]}</span></button>
                    })}</div>
                    {answerChecked && <div role="status" className={`mt-4 rounded-xl p-3 text-sm leading-6 ${selectedAnswer === q.answer ? 'bg-[#e3f4f0] text-[#16665a]' : 'bg-[#fdeae6] text-[#8f2f1f]'}`}>
                      <p className="font-bold">{selectedAnswer === q.answer ? (lang === 'si' ? 'නිවැරදියි.' : 'Correct.') : (lang === 'si' ? 'නැවත සිතා බලමු.' : 'Not quite.')}</p>
                      {selectedAnswer !== q.answer && <><p>{lang === 'si' ? 'වඩා ආරක්ෂිත පිළිතුර:' : 'Safer choice:'} {q.options[q.answer][lang]}</p><p className="text-[11px] opacity-80">{q.options[q.answer][otherLang]}</p></>}
                      <p className="mt-1">{q.explanation[lang]}</p><p className="mt-1 text-[11px] opacity-80">{q.explanation[otherLang]}</p>
                    </div>}
                    <Button onClick={answerChecked ? nextQuestion : checkAnswer} disabled={selectedAnswer === null} className="mt-6 w-full rounded-md bg-[#7a1633] text-[#faf7f4] hover:bg-[#5e0f2a]">{!answerChecked ? (lang === 'si' ? 'පිළිතුර පරීක්ෂා කරන්න' : 'Check answer') : quizIndex === questions.length - 1 ? (lang === 'si' ? 'ප්‍රතිඵල බලන්න' : 'See results') : (lang === 'si' ? 'ඊළඟ ප්‍රශ්නය' : 'Next question')} <ArrowRight data-icon="inline-end" /></Button>
                    {!(answerChecked && quizIndex === questions.length - 1) && (quizLog.length >= MIN_ANSWERED_TO_FINISH
                      ? <button onClick={() => finishStage(quizLog.length)} className="mt-3 w-full rounded-md border border-dashed border-[#c995a4] px-3 py-2 text-xs font-bold text-[#7a1633] hover:border-[#7a1633]">{lang === 'si' ? `දැන්ම අවසන් කරන්න (පිළිතුරු දුන්නේ ${quizLog.length}ක්)` : `Finish now with ${quizLog.length} answered`}</button>
                      : <p className="mt-3 text-center text-[11px] leading-5 text-[#8a757b]">{lang === 'si' ? `ප්‍රශ්න ${MIN_ANSWERED_TO_FINISH}කට පිළිතුරු දුන් පසු ඔබට කලින් අවසන් කළ හැක.` : `You can finish early after answering ${MIN_ANSWERED_TO_FINISH} questions.`}</p>)}
                  </>}

                  {quizView === 'recommendation' && <>
                    <div className="mt-5 rounded-2xl border border-[#e6dcdf] bg-[#faf3f4] p-5"><div className="flex items-center gap-2 text-[#7a1633]"><Target className="size-4" /><p className="text-[11px] font-bold uppercase tracking-[0.13em]">{lang === 'si' ? 'ඔබේ සාමාන්‍ය මට්ටමේ ප්‍රතිඵලය' : 'Your normal-level result'}</p></div><p className="mt-2 text-3xl font-bold text-[#2a0c14]">{quizScore} / {quizAnswered}</p>
                      <p className="mt-2 text-sm leading-6 text-[#6b5a60]">{route === 'easy' ? (lang === 'si' ? 'ඔබට මෙම කුසලතාව සඳහා අමතර සහාය පුහුණුවක් නිර්දේශ කරමු.' : 'We recommend extra support practice for this skill.') : (lang === 'si' ? 'ඔබ මූලික කරුණු හොඳින් තේරුම්ගෙන ඇත. අභියෝගාත්මක අවස්ථා පුහුණු වෙමු.' : 'You showed a good grasp of the core ideas. Continue with advanced scenarios.')}</p>
                      {feedback && <p className="mt-3 rounded-lg bg-white px-3 py-2 text-sm leading-6 text-[#3d2a30]">{feedback[lang]}</p>}
                    </div>
                    <div className="mt-4 rounded-xl border border-[#e6dcdf] p-4"><h3 className="text-sm font-bold text-[#2a0c14]">{lang === 'si' ? 'සංකල්ප අනුව හඳුනාගත් පුහුණු අවශ්‍යතා' : 'Concept-level practice signals'}</h3>{weakConcepts.length ? <div className="mt-3 flex flex-wrap gap-2">{weakConcepts.map((item) => <span key={item.concept} className="rounded-full bg-[#fff4df] px-3 py-1.5 text-[11px] font-semibold text-[#795d20]">{(conceptLabels[item.concept] ?? { en: item.concept, si: item.concept })[lang]} · {item.incorrect}/{item.attempted} {lang === 'si' ? 'වැරදි' : 'incorrect'}</span>)}</div> : <p className="mt-2 text-xs leading-5 text-[#6b5a60]">{lang === 'si' ? 'වැරදි පිළිතුරු සටහන් වී නැත. අභියෝගාත්මක අවස්ථා පුහුණු කිරීම තෝරාගෙන ඇත.' : 'No incorrect responses were recorded; the challenge path is recommended.'}</p>}<p className="mt-3 text-xs leading-5 text-[#6b5a60]">{lang === 'si' ? 'සංකල්ප ප්‍රතිශතය අනුව දුර්වලම සංකල්ප තෝරා, සමාන ප්‍රතිඵලවලදී ප්‍රශ්න බැංකුවේ මුල් අනුපිළිවෙළ භාවිත කරයි.' : 'Weak concepts are ranked by incorrect share; ties use the item bank order for a stable, explainable choice.'}</p><p className="mt-2 text-[10px] leading-5 text-[#8a757b]">{lang === 'si' ? 'මෙම ප්‍රතිඵල පුහුණු ඉඟි පමණි; එක් සංකල්පයක ප්‍රශ්න කිහිපයක් පමණක් තිබිය හැක.' : 'These are practice signals, not a definitive assessment; some concepts have only a few items.'}</p></div>
                    <div className="mt-4 rounded-xl bg-[#eef8f6] px-4 py-3 text-[11px] leading-5 text-[#356a61]">{lang === 'si' ? '0–10/15: සහාය මාර්ගය · 11–15/15: අභියෝග මාර්ගය. මෙය යෝජිත සීමාවක් පමණක් වන අතර නියමු පරීක්ෂාවෙන් තහවුරු කළ යුතුය.' : '0–10/15: support path · 11–15/15: challenge path. This proposed threshold needs pilot testing.'}</div>
                    <Button onClick={() => setQuizView('lesson')} className="mt-5 w-full rounded-md bg-[#7a1633] text-[#faf7f4] hover:bg-[#5e0f2a]">{lang === 'si' ? (route === 'easy' ? 'සහාය කථා පුවරුව බලන්න' : 'අභියෝග කථා පුවරුව බලන්න') : (route === 'easy' ? 'Continue to support storyboard' : 'Continue to challenge storyboard')} <ArrowRight data-icon="inline-end" /></Button>
                  </>}

                  {quizView === 'lesson' && storyboard && <>
                    <div className="mt-5 rounded-2xl border border-[#e6dcdf] bg-[#faf3f4] p-4 sm:p-5"><div className="flex flex-wrap items-center justify-between gap-2">{lessonVideos[activeQuiz]?.[route] && <video key={lessonVideos[activeQuiz]![route]} src={lessonVideos[activeQuiz]![route]} controls playsInline preload="metadata" className="mb-4 aspect-video w-full rounded-xl bg-black" aria-label={storyboard.title[lang]} />}
                      <span className="rounded-full bg-[#f5e4e8] px-3 py-1 text-[10px] font-bold text-[#7a1633]">{lessonVideos[activeQuiz]?.[route] ? (route === 'easy' ? (lang === 'si' ? 'සහාය වීඩියෝව' : 'Support video') : (lang === 'si' ? 'අභියෝග වීඩියෝව' : 'Challenge video')) : route === 'easy' ? (lang === 'si' ? 'සහාය වීඩියෝ කථා පුවරුව' : 'Support video storyboard') : (lang === 'si' ? 'අභියෝග වීඩියෝ කථා පුවරුව' : 'Challenge video storyboard')}</span><span className="text-[10px] font-semibold text-[#8a757b]">{storyboard.duration}</span></div><h3 className="mt-3 text-lg font-bold text-[#2a0c14]">{storyboard.title[lang]}</h3><p className="mt-1 text-sm leading-6 text-[#6b5a60]">{storyboard.objective[lang]}</p>
                      {feedback && weakConcepts.length > 0 && <p className="mt-3 rounded-lg bg-[#fff4df] px-3 py-2 text-[11px] leading-5 text-[#795d20]">{feedback[lang]}</p>}
                      <div className="mt-4 grid gap-2">{storyboard.beats.map((beat, index) => <div key={index} className="flex gap-3 rounded-xl bg-white p-3"><span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#7a1633] text-[10px] font-bold text-[#f2c466]">{index + 1}</span><div><p className="text-[12px] leading-5 text-[#3d2a30]">{beat[lang]}</p><p className="mt-1 text-[11px] leading-5 text-[#8a757b]">{beat[otherLang]}</p></div></div>)}</div></div>
                    <Button onClick={() => startStage(route)} className="mt-5 w-full rounded-md bg-[#7a1633] text-[#faf7f4] hover:bg-[#5e0f2a]">{beginPracticeLabel} <ArrowRight data-icon="inline-end" /></Button>
                  </>}

                  {quizView === 'evaluation' && <>
                    <div className="mt-5 rounded-2xl border border-[#d2ebe5] bg-[#eef8f6] p-5"><div className="flex items-center gap-2 text-[#2a8f86]"><Check className="size-5" /><h3 className="text-lg font-bold text-[#2a0c14]">{lang === 'si' ? 'පුහුණුව සම්පූර්ණයි' : 'Practice complete'}</h3></div><p className="mt-2 text-sm leading-6 text-[#4b6963]">{lang === 'si' ? `ඔබ ප්‍රශ්න ${quizAnswered}න් ${quizScore}කට නිවැරදිව පිළිතුරු දුන්නා.` : `You answered ${quizScore} of ${quizAnswered} questions correctly.`}</p></div>
                    <div className="mt-4 rounded-2xl border border-[#e6dcdf] p-5"><h3 className="text-sm font-bold text-[#2a0c14]">{lang === 'si' ? 'පර්යේෂණ ඇගයීම සඳහා සැලසුම' : 'Research evaluation plan'}</h3><p className="mt-2 text-xs leading-5 text-[#6b5a60]">{lang === 'si' ? 'මෙම ප්‍රශ්න ඉගැන්වීමේ පුහුණුවට පමණි; වලංගු පූර්ව/පශ්චාත් පරීක්ෂණ නොවේ. පර්යේෂණ ඇගයීම වෙනම සැලසුම් කළ යුතුය.' : 'This question bank is for teaching practice, not validated pre/post assessment. Research assessment must be separate.'}</p>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-5 text-[#6b5a60]">{(lang === 'si' ? ['අනුවර්තී සහ අනුවර්තී නොවන කණ්ඩායම් සඳහා සමාන ස්වාධීන පූර්ව/පශ්චාත් පරීක්ෂණ සකස් කරන්න.', 'වංචා හඳුනාගැනීමේ කාර්යයක්, SUS භාවිත පහසුව ප්‍රශ්නාවලිය සහ කෙටි ප්‍රතිචාර ඇතුළත් කරන්න.', 'නියමු පරීක්ෂාව සහ විශ්වවිද්‍යාල ආචාරධර්ම අනුමැතිය/දැනුවත් එකඟතාව ලබාගන්න.', 'සැබෑ මුරපද, OTP, බැංකු තොරතුරු හෝ පුද්ගලික වංචා පණිවිඩ එකතු නොකරන්න.'] : ['Use separate, equivalent pre/post tests for adaptive and non-adaptive groups.', 'Include a scam-identification task, the System Usability Scale (SUS), and short feedback.', 'Pilot the materials and obtain university ethics approval and informed consent.', 'Do not collect real passwords, OTPs, banking details or personal scam messages.']).map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                    <p className="mt-3 text-[10px] leading-5 text-[#8a757b]">{lang === 'si' ? 'මෙම මූලාකෘතිය පර්යේෂණ ප්‍රතිචාර එකතු නොකරයි. ප්‍රශ්න කෙටුම්පත් වන අතර විශේෂඥ සමාලෝචනය සහ නියමු පරීක්ෂාව අවශ්‍යය.' : 'This prototype does not collect research responses. Items are drafts and require expert review and piloting.'}</p>
                    <Button onClick={() => setActiveQuiz(null)} className="mt-5 w-full rounded-md bg-[#7a1633] text-[#faf7f4] hover:bg-[#5e0f2a]">{lang === 'si' ? 'පාඩම අවසන් කරන්න' : 'Finish lesson'} <Check data-icon="inline-end" /></Button>
                  </>}

                  {quizNotice && <p role="alert" className="mt-4 rounded-xl bg-[#fdeae6] px-3 py-2 text-[11px] font-semibold text-[#b3341f]">{quizNotice}</p>}
                </div>
              </div>
            )
          })()}

      {certOpen && <CertificateDialog onClose={() => setCertOpen(false)} name={profileName} sinhala={si} topics={certTopics} overall={overall} issuedAt={certIssuedAt} seed={profileEmail || profileName} earned={certEarned} earnedCount={lessonsDone} totalCount={skills.length} guidance={guidance} conceptLabel={(concept) => conceptLabels[concept] ?? { en: concept, si: concept }} onPracticeTopic={(topic) => { setCertOpen(false); openQuiz(topic) }} onLabTopic={(topic) => { setCertOpen(false); chooseLabTopic(topic); goTo('Practice lab') }} />}
      <button onClick={() => setChatOpen(!chatOpen)} className="sl-fab" aria-label={chatOpen ? 'Close assistant' : 'Open assistant'}>{chatOpen ? <X className="size-5" /> : <Bot className="size-6" />}</button>
      {chatOpen && <aside className="fixed bottom-24 right-5 z-30 flex w-[min(calc(100vw-2.5rem),350px)] flex-col overflow-hidden rounded-2xl border border-[#e6dcdf] bg-white shadow-[0_20px_60px_rgba(42,7,16,0.26)]"><div className="flex items-center justify-between bg-[#7a1633] px-5 py-4 text-white"><div className="flex items-center gap-3"><div className="flex size-9 items-center justify-center rounded-xl bg-white/10"><Bot className="size-5" /></div><div><p className="text-[13px] font-bold">CyberSafe Assistant</p><p className="text-[10px] text-[#f0cfd6]">Here to help you learn safely</p></div></div><button onClick={() => setChatOpen(false)} className="text-white/70 hover:text-white" aria-label="Close assistant"><X className="size-4" /></button></div><div className="flex flex-col gap-3 bg-[#faf5f6] p-4"><div ref={chatScrollRef} className="flex max-h-[min(46vh,340px)] flex-col gap-3 overflow-y-auto pr-1"><div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white p-3 text-[12px] leading-5 text-[#4a3a40] shadow-sm">Hi {profileName}! I can explain lessons, clarify cyber safety terms, or help you think through a practice message. What would you like to learn?</div>{chatMessages.length === 0 && <div className="flex flex-wrap gap-2"><button type="button" onClick={() => sendChat('What is phishing?')} className="rounded-full border border-[#e6d3d8] bg-white px-3 py-2 text-[10px] font-semibold text-[#7a1633]">What is phishing?</button><button type="button" onClick={() => sendChat('Explain OTP safety')} className="rounded-full border border-[#e6d3d8] bg-white px-3 py-2 text-[10px] font-semibold text-[#7a1633]">Explain OTP safety</button></div>}{chatMessages.map((message, index) => message.role === 'user' ? <div key={index} className="max-w-[85%] self-end whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-[#7a1633] p-3 text-[12px] leading-5 text-white">{message.text}</div> : <div key={index} className="max-w-[92%] break-words rounded-2xl rounded-tl-sm bg-white p-3 text-[12px] leading-5 text-[#4a3a40] shadow-sm"><ChatText text={message.text} /></div>)}{chatLoading && <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm" role="status" aria-label="CyberSafe Assistant is typing"><span className="size-1.5 animate-bounce rounded-full bg-[#7a1633]" /><span className="size-1.5 animate-bounce rounded-full bg-[#7a1633] [animation-delay:150ms]" /><span className="size-1.5 animate-bounce rounded-full bg-[#7a1633] [animation-delay:300ms]" /></div>}{chatError && <p role="alert" className="rounded-xl bg-[#fdeae6] px-3 py-2 text-[11px] font-semibold text-[#b3341f]">{chatError}</p>}</div><form onSubmit={(event) => { event.preventDefault(); sendChat() }} className="mt-2 flex items-center gap-2 rounded-xl border border-[#e6dcdf] bg-white px-3 py-2"><input value={chatInput} onChange={(event) => setChatInput(event.target.value)} maxLength={1500} className="min-w-0 flex-1 bg-transparent text-[11px] outline-none placeholder:text-[#a8939a]" placeholder="Ask a safe question..." aria-label="Ask assistant a question" /><button type="submit" disabled={chatLoading || !chatInput.trim()} className="flex size-7 items-center justify-center rounded-lg bg-[#f5e4e8] text-[#7a1633] transition-colors hover:bg-[#efd6dc] disabled:opacity-50" aria-label="Send question"><ArrowRight className="size-3.5" /></button></form><p className="px-1 text-[9px] text-[#a8939a]">For learning only. Never share passwords, OTPs, or private details.</p></div></aside>}
    </div>
  )
}

export default CyberSafeDashboard
