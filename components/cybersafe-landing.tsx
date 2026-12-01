'use client'

import { useEffect, useRef, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Activity, ArrowRight, ArrowUp, BookOpen, CheckCircle2, Circle, Compass, Eye, EyeOff, Globe2, Landmark, LockKeyhole, MessageSquare, Phone, RotateCcw, ShieldAlert, ShieldCheck, Target, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { checkPassword, LEVEL_LABELS, RULE_LABELS, type RuleKey, type StrengthLevel } from '@/lib/password-strength'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

/* ---------- Content ---------- */

const cards = [
  { en: 'SMS: "Your electricity will be disconnected tonight. Pay LKR 4,850 now: http://pay-bill.example-lk.top"', si: 'SMS: "අද රාත්‍රියේ ඔබේ විදුලිය විසන්ධි කෙරේ. දැන්ම රු. 4,850 ගෙවන්න: http://pay-bill.example-lk.top"', scam: true, whyEn: 'A threat, a deadline and a link that is not the official site. Check your bill in the official app instead.', whySi: 'තර්ජනයක්, කාල සීමාවක් සහ නිල අඩවිය නොවන සබැඳියක්. ඒ වෙනුවට නිල යෙදුමෙන් බිල පරීක්ෂා කරන්න.' },
  { en: 'Bank app alert: "LKR 2,500 sent to Nimal. If this was not you, open your app and use in-app help."', si: 'බැංකු යෙදුම් දැනුම්දීම: "නිමල්ට රු. 2,500ක් යැවිණි. ඔබ නොවේ නම්, යෙදුම විවෘත කර ඇතුළත ඇති උදව් භාවිතා කරන්න."', scam: false, whyEn: 'No link and no request for codes. It only informs you. If unsure, still check inside your own app.', whySi: 'සබැඳියක් හෝ කේත ඉල්ලීමක් නැත. එය දැනුම් දෙන්නේ පමණි. සැක නම්, ඔබේම යෙදුම තුළ පරීක්ෂා කරන්න.' },
  { en: 'Message: "Overseas job guaranteed! Pay LKR 75,000 registration today to secure your visa."', si: 'පණිවිඩය: "විදේශ රැකියාව සහතිකයි! වීසා ලබාගැනීමට අදම රු. 75,000ක ලියාපදිංචි ගාස්තුවක් ගෙවන්න."', scam: true, whyEn: 'Guarantees and upfront fees are classic warning signs. Verify any agency with the Sri Lanka Bureau of Foreign Employment (SLBFE).', whySi: 'සහතික දීම සහ කල්තියා ගාස්තු ඉල්ලීම අනතුරු ඇඟවීමකි. ඕනෑම නියෝජිතායතනයක් විදේශ සේවා නියුක්ති කාර්යාංශයෙන් (SLBFE) තහවුරු කරගන්න.' },
  { en: 'Phone call: "I am from your bank. Read me the OTP we just sent or your account will be frozen."', si: 'දුරකථන ඇමතුම: "මම ඔබේ බැංකුවෙන්. අප දැන් එවූ OTP එක කියවන්න, නැතිනම් ඔබේ ගිණුම අත්හිටුවනු ඇත."', scam: true, whyEn: 'Nobody from a bank needs your OTP. Hang up and call the number printed on your card.', whySi: 'බැංකුවකින් ඔබේ OTP ඉල්ලන්නේ නැත. ඇමතුම නවත්වා කාඩ්පතේ ඇති අංකයට අමතන්න.' },
]

const paths: { icon: LucideIcon; en: string; si: string; exEn: string; exSi: string }[] = [
  { icon: Eye, en: 'Phishing', si: 'ෆිෂිං', exEn: 'A "parcel held" SMS with a link to pay a small fee.', exSi: 'කුඩා ගාස්තුවක් ගෙවීමට සබැඳියක් සහිත "පාර්සලය රඳවා ඇත" SMS එකක්.' },
  { icon: Target, en: 'Online scams', si: 'අන්තර්ජාල වංචා', exEn: 'A prize that needs a "delivery fee" before you can claim it.', exSi: 'ලබාගැනීමට පෙර "බෙදාහැරීමේ ගාස්තුවක්" ඉල්ලන ත්‍යාගයක්.' },
  { icon: LockKeyhole, en: 'OTP safety', si: 'OTP ආරක්ෂාව', exEn: 'A "bank officer" asking you to read the code aloud.', exSi: 'කේතය කියවන්නැයි ඉල්ලන "බැංකු නිලධාරියෙක්".' },
  { icon: ShieldCheck, en: 'Password safety', si: 'මුරපද ආරක්ෂාව', exEn: 'One password shared by your email, Facebook and shopping accounts.', exSi: 'ඊමේල්, Facebook සහ සාප්පු ගිණුම් සඳහා එකම මුරපදයක්.' },
  { icon: Compass, en: 'Social engineering', si: 'සමාජ ඉංජිනේරුකරණය', exEn: '"Your cousin" on a new number asking for LKR 20,000 urgently.', exSi: 'අලුත් අංකයකින් හදිසියේ රු. 20,000ක් ඉල්ලන "ඔබේ ඥාතියා".' },
  { icon: Globe2, en: 'Safe browsing', si: 'ආරක්ෂිත බ්‍රවුසින්', exEn: 'bank.lk.login-alert.net looks right, but the real domain is login-alert.net.', exSi: 'bank.lk.login-alert.net නිවැරදි ලෙස පෙනේ, නමුත් සැබෑ වසම login-alert.net ය.' },
]

const ticker = [
  ['Fake bill and disconnection SMS', 'ව්‍යාජ බිල් සහ විසන්ධි කිරීමේ SMS'],
  ['Foreign job fee scams', 'විදේශ රැකියා ගාස්තු වංචා'],
  ['Prize and lottery messages', 'ත්‍යාග සහ ලොතරැයි පණිවිඩ'],
  ['"Bank officer" OTP calls', '"බැංකු නිලධාරී" OTP ඇමතුම්'],
  ['Fake payment screenshots', 'ව්‍යාජ ගෙවීම් තිර රූ'],
  ['Cousin-in-trouble messages', 'ඥාතියා අමාරුවේ යැයි පණිවිඩ'],
]

const steps: { icon: LucideIcon; en: string; si: string; bEn: string; bSi: string }[] = [
  { icon: BookOpen, en: 'Learn', si: 'ඉගෙන ගන්න', bEn: 'Short lessons built on real Sri Lankan examples.', bSi: 'ශ්‍රී ලංකාවේ සැබෑ උදාහරණ සහිත කෙටි පාඩම්.' },
  { icon: Target, en: 'Practice', si: 'පුහුණු වන්න', bEn: 'Realistic simulations show at once which choice is safer.', bSi: 'යථාර්ථවාදී අභ්‍යාසවලින් ආරක්ෂිත තේරීම ඒ වෙලාවේම දැනගන්න.' },
  { icon: ShieldCheck, en: 'Stay protected', si: 'ආරක්ෂිතව සිටින්න', bEn: 'Spot the warning signs before you pay, click or share.', bSi: 'ගෙවීමට, ක්ලික් කිරීමට හෝ බෙදාගැනීමට පෙර අනතුරු ඇඟවීම් හඳුනාගන්න.' },
]

const checks = [
  ['Urgency or threats', 'හදිසි බව හෝ තර්ජන'],
  ['A link or number you do not recognise', 'හඳුනා නොගන්නා සබැඳියක් හෝ අංකයක්'],
  ['A request for an OTP, PIN or password', 'OTP, PIN හෝ මුරපදයක් ඉල්ලීම'],
  ['Payment demanded before a promised reward', 'පොරොන්දු වූ දෙයට පෙර ගෙවීමක් ඉල්ලීම'],
]

const sources: { icon: LucideIcon; tEn: string; tSi: string; bEn: string; bSi: string }[] = [
  { icon: Landmark, tEn: 'Jobs abroad', tSi: 'විදේශ රැකියා', bEn: 'Confirm the agency with the Sri Lanka Bureau of Foreign Employment before you pay anything.', bSi: 'මුදල් ගෙවීමට පෙර නියෝජිතායතනය විදේශ සේවා නියුක්ති කාර්යාංශයෙන් තහවුරු කරගන්න.' },
  { icon: ShieldAlert, tEn: 'Cyber incidents', tSi: 'සයිබර් සිදුවීම්', bEn: 'Report online fraud and incidents to Sri Lanka CERT|CC.', bSi: 'අන්තර්ජාල වංචා සහ සිදුවීම් ශ්‍රී ලංකා CERT|CC වෙත වාර්තා කරන්න.' },
  { icon: Phone, tEn: 'Bank messages', tSi: 'බැංකු පණිවිඩ', bEn: 'Use the number on your card or the official app, never a number inside a message.', bSi: 'පණිවිඩයක ඇති අංකයක් නොව, කාඩ්පතේ ඇති අංකය හෝ නිල යෙදුම භාවිතා කරන්න.' },
  { icon: Activity, tEn: 'Utility bills', tSi: 'උපයෝගිතා බිල්පත්', bEn: 'Check balances in the official app or at the counter, not through links in an SMS.', bSi: 'SMS සබැඳි වෙනුවට නිල යෙදුම හෝ කවුන්ටරය හරහා බිල් පරීක්ෂා කරන්න.' },
]

/* ---------- Illustrations ---------- */

function LotusTower({ id }: { id: string }) {
  const g = `${id}-g`
  const s = `${id}-s`
  const st = { fill: 'none', stroke: '#e8c36a', strokeWidth: 1.4, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 200 600" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e8c36a" stopOpacity=".32" /><stop offset="1" stopColor="#7a1633" stopOpacity=".3" /></linearGradient>
        <linearGradient id={s} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f6dc9a" /><stop offset="1" stopColor="#c9962f" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="564" rx="80" ry="22" {...st} opacity=".5" />
      <ellipse cx="100" cy="557" rx="72" ry="19" {...st} opacity=".75" />
      <ellipse cx="100" cy="550" rx="54" ry="13" {...st} fill={`url(#${g})`} />
      <path d="M92 334 H108 L112 548 H88Z" {...st} fill={`url(#${g})`} />
      {[384, 432, 480].map((y) => <path key={y} d={`M91 ${y} H109`} stroke="#e8c36a" strokeWidth=".8" opacity=".4" />)}
      <path d="M82 298 Q100 312 118 298 L114 334 Q100 342 86 334Z" {...st} fill={`url(#${g})`} />
      <path d="M88 176 C76 186 70 214 71 240 C72 268 84 290 100 298 C116 290 128 268 129 240 C130 214 124 186 112 176Z" {...st} fill={`url(#${g})`} />
      <path d="M100 298 C90 262 90 218 100 178 C110 218 110 262 100 298Z" {...st} strokeWidth="1" opacity=".8" />
      <path d="M100 298 C80 282 70 244 74 204 C86 218 94 254 100 298Z" {...st} strokeWidth="1" opacity=".7" />
      <path d="M100 298 C120 282 130 244 126 204 C114 218 106 254 100 298Z" {...st} strokeWidth="1" opacity=".7" />
      {[[100, 206], [100, 238], [100, 270], [84, 232], [116, 232], [80, 214], [120, 214]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="1.8" fill="#f6dc9a" className="lk-glow" style={{ animationDelay: `${i * 0.35}s` }} />)}
      <path d="M93 150 H107 L110 158 H90Z" {...st} />
      <path d="M90 158 H110 L112 176 H88Z" {...st} />
      <path d="M98.8 150 L99.3 14 L100 4 L100.7 14 L101.2 150Z" fill={`url(#${s})`} />
      {[40, 80, 120].map((y) => <ellipse key={y} cx="100" cy={y} rx="3" ry="1.3" {...st} />)}
      <circle cx="100" cy="4" r="2.6" fill="#ff5a5a" className="lk-blink" />
    </svg>
  )
}

function WalkerBot() {
  const gold = '#e3b04b'
  const dark = '#2a1a1f'
  return (
    <svg viewBox="0 0 120 160" className="w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="bot-armor" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#b02a52" /><stop offset="1" stopColor="#4a0d20" /></linearGradient>
      </defs>
      <ellipse cx="61" cy="150" rx="36" ry="3.5" fill="#000" opacity=".4" />
      <g className="lk-bob">
        {/* arms */}
        <g className="lk-arm-b">
          <rect x="33" y="46" width="11" height="20" rx="4" fill={dark} stroke={gold} />
          <rect x="32" y="64" width="13" height="18" rx="4" fill="url(#bot-armor)" stroke={gold} />
          <circle cx="38.5" cy="86" r="5" fill={gold} />
        </g>
        <g className="lk-arm-a">
          <rect x="78" y="46" width="11" height="20" rx="4" fill={dark} stroke={gold} />
          <rect x="77" y="64" width="13" height="18" rx="4" fill="url(#bot-armor)" stroke={gold} />
          <circle cx="83.5" cy="86" r="5" fill={gold} />
        </g>
        {/* legs */}
        <g className="lk-leg-b">
          <rect x="63" y="88" width="13" height="26" rx="4" fill={dark} stroke={gold} />
          <rect x="64" y="114" width="11" height="26" rx="3" fill="url(#bot-armor)" stroke={gold} />
          <circle cx="69.5" cy="115" r="5" fill={gold} />
          <path d="M60 140 H80 L87 148 H58Z" fill="#1a0a10" stroke={gold} strokeLinejoin="round" />
        </g>
        <g className="lk-leg-a">
          <rect x="45" y="88" width="13" height="26" rx="4" fill={dark} stroke={gold} />
          <rect x="46" y="114" width="11" height="26" rx="3" fill="url(#bot-armor)" stroke={gold} />
          <circle cx="51.5" cy="115" r="5" fill={gold} />
          <path d="M42 140 H62 L69 148 H40Z" fill="#1a0a10" stroke={gold} strokeLinejoin="round" />
        </g>
        {/* torso */}
        <path d="M40 37 H82 L78 72 H44Z" fill="url(#bot-armor)" stroke={gold} strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M61 42 l9 3 v8 q0 7 -9 11 q-9 -4 -9 -11 v-8z" fill="rgba(94,224,208,.15)" stroke="#5ee0d0" strokeWidth="1.4" className="lk-glow" />
        <path d="M56.5 53 l3.5 3.5 l6.5 -7" fill="none" stroke="#5ee0d0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="48" y="72" width="26" height="12" rx="2" fill="#1a0a10" stroke={gold} />
        <path d="M52 76 H70 M52 80 H70" stroke={gold} strokeWidth=".8" opacity=".6" />
        <rect x="46" y="84" width="30" height="8" rx="2" fill={dark} stroke={gold} />
        <circle cx="38" cy="42" r="8" fill="url(#bot-armor)" stroke={gold} strokeWidth="1.2" />
        <circle cx="84" cy="42" r="8" fill="url(#bot-armor)" stroke={gold} strokeWidth="1.2" />
        {/* head */}
        <rect x="57" y="31" width="8" height="6" fill={dark} />
        <path d="M48 12 Q48 8 52 8 H72 Q76 8 76 12 V28 Q76 32 72 32 H52 Q48 32 48 28Z" fill="url(#bot-armor)" stroke={gold} strokeWidth="1.2" />
        <path d="M50 10 L45 0 L55 8Z M74 10 L79 0 L69 8Z" fill={gold} />
        <rect x="56" y="16" width="19" height="7" rx="2.5" fill="#5ee0d0" className="lk-glow" />
        <rect x="58" y="26" width="12" height="3" rx="1" fill={gold} opacity=".8" />
      </g>
    </svg>
  )
}

function ThreatStream({ className = '' }: { className?: string }) {
  const lanes = [20, 56, 92, 128]
  const safe = [
    { lane: 0, delay: '0s', dur: '11s' }, { lane: 1, delay: '-6s', dur: '14s' },
    { lane: 2, delay: '-4s', dur: '13s' }, { lane: 3, delay: '-9s', dur: '10s' },
  ]
  const threats = [
    { lane: 1, delay: '-1s', dur: '9s' }, { lane: 3, delay: '-5s', dur: '11s' },
    { lane: 0, delay: '-8s', dur: '10s' }, { lane: 2, delay: '-2.5s', dur: '12s' },
  ]
  const fade = 'linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)'
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <div className="absolute inset-0 overflow-hidden" style={{ WebkitMaskImage: fade, maskImage: fade }}>
        {lanes.map((b) => <div key={b} className="absolute inset-x-0 h-px" style={{ bottom: b + 3, background: 'linear-gradient(90deg,transparent,rgba(227,176,75,.35) 20%,rgba(227,176,75,.35) 80%,transparent)' }} />)}
        <div className="lk-glow absolute bottom-0 left-1/2 top-14 -ml-16 w-32 bg-gradient-to-r from-transparent via-[#5ee0d0]/15 to-transparent" />
        <div className="absolute bottom-0 left-1/2 top-14 w-px bg-gradient-to-b from-[#e3b04b]/70 to-[#e3b04b]/10" />
        {safe.map((p, i) => <span key={`s${i}`} className="lk-safe absolute left-0 h-1.5 w-6 rounded-full" style={{ bottom: lanes[p.lane], animationDelay: p.delay, animationDuration: p.dur }} />)}
        {threats.map((p, i) => <span key={`t${i}`} className="lk-threat absolute left-0 h-1.5 w-6 rounded-full bg-[#ff5a5a] shadow-[0_0_10px_#ff5a5a]" style={{ bottom: lanes[p.lane], animationDelay: p.delay, animationDuration: p.dur }} />)}
      </div>
      <div className="absolute left-1/2 top-2 -translate-x-1/2">
        <span className="relative grid size-11 place-items-center rounded-full border border-[#e3b04b]/60 bg-[#7a1633] text-[#f2c466] shadow-[0_0_24px_rgba(94,224,208,.25)]"><ShieldCheck className="size-5" /></span>
      </div>
      <div className="absolute left-1/2 top-[30px] size-0">
        {['0s', '1.5s'].map((d) => <span key={d} className="lk-ping absolute -left-14 -top-14 size-28 rounded-full border border-[#5ee0d0]/60" style={{ animationDelay: d }} />)}
      </div>
      <span className="lk-mono absolute bottom-0 left-[9%] text-[9px] uppercase tracking-[0.2em] text-white/40">Incoming traffic</span>
      <span className="lk-mono absolute bottom-0 right-[9%] text-[9px] uppercase tracking-[0.2em] text-[#5ee0d0]/70">Verified · Safe</span>
    </div>
  )
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`lk-reveal ${on ? 'lk-in' : ''} ${className}`}>{children}</div>
}

/* ---------- Page ---------- */

const METER_COLORS: Record<StrengthLevel, string> = { empty: '#e6dcdf', weak: '#d64532', fair: '#e8a33a', good: '#4aa38f', strong: '#1f7a5c' }
const RULE_ORDER: RuleKey[] = ['length', 'lower', 'upper', 'number', 'symbol', 'common', 'personal']

// Password input with a show/hide eye button. On signup it also shows a live strength meter and the rule checklist.
function PasswordField({ label, placeholder, className, signup, name, email, si, value, onValueChange }: {
  label: string; placeholder: string; className: string; signup: boolean; name: string; email: string; si: boolean
  value: string; onValueChange: (value: string) => void
}) {
  const [visible, setVisible] = useState(false)
  const check = checkPassword(value, name, email)
  const t = (en: string, sinhala: string) => (si ? sinhala : en)
  const lang = si ? 'si' : 'en'
  const inputId = 'auth-password'
  return (
    <div className="flex flex-col gap-2 text-xs font-semibold text-[#3d2a30]">
      <label htmlFor={inputId}>{label}</label>
      <div className="relative">
        <input id={inputId} required name="password" type={visible ? 'text' : 'password'} value={value} onChange={(event) => onValueChange(event.target.value)} placeholder={placeholder} autoComplete={signup ? 'new-password' : 'current-password'} aria-describedby={signup ? 'password-help' : undefined} className={`${className} w-full pr-11`} />
        <button type="button" onClick={() => setVisible((current) => !current)} aria-label={visible ? t('Hide password', 'මුරපදය සඟවන්න') : t('Show password', 'මුරපදය පෙන්වන්න')} aria-pressed={visible} title={visible ? t('Hide password', 'මුරපදය සඟවන්න') : t('Show password', 'මුරපදය පෙන්වන්න')} className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-[#7a1633] hover:bg-[#faf0f2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7a1633]/30">
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {signup && <div id="password-help" className="rounded-lg bg-[#faf5f6] p-3 font-normal">
        <div className="flex items-center gap-2" aria-live="polite">
          <div className="flex flex-1 gap-1" aria-hidden="true">{[1, 2, 3, 4].map((step) => <span key={step} className="h-1.5 flex-1 rounded-full transition-colors" style={{ background: check.score >= step ? METER_COLORS[check.level] : METER_COLORS.empty }} />)}</div>
          <span className="w-20 text-right text-[11px] font-bold" style={{ color: METER_COLORS[check.level] }}>{value ? `${t('Strength', 'ශක්තිය')}: ${LEVEL_LABELS[check.level][lang]}` : ''}</span>
        </div>
        <ul className="mt-2 grid gap-1 sm:grid-cols-2">{RULE_ORDER.map((key) => {
          const met = value.length > 0 && check.rules[key]
          return <li key={key} className={`flex items-center gap-1.5 text-[11px] leading-4 ${met ? 'text-[#1f7a5c]' : 'text-[#8a757b]'}`}>{met ? <CheckCircle2 className="size-3.5 shrink-0" /> : <Circle className="size-3.5 shrink-0" />}<span>{RULE_LABELS[key][lang]}</span></li>
        })}</ul>
        <p className="mt-2 text-[10px] leading-4 text-[#8a757b]">{t('Tip: a few random words with numbers and symbols is easy to remember and hard to guess. Never reuse a password from another account.', 'ඉඟිය: ඉලක්කම් සහ සංකේත සහිත අහඹු වචන කිහිපයක් මතක තබාගැනීමට පහසු අතර අනුමාන කිරීමට අපහසුය. වෙනත් ගිණුමක මුරපදයක් නැවත භාවිත නොකරන්න.')}</p>
      </div>}
    </div>
  )
}

export function CyberSafeLanding({ onLogin }: { onLogin: () => void }) {
  const DEMO_PASSWORD = 'LearnSafe123!'
  const [draft, setDraft] = useState({ name: '', email: '', password: DEMO_PASSWORD }) // login form starts with the demo account
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login')
  const [authError, setAuthError] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [language, setLanguage] = useState<'EN' | 'සිං'>('EN')
  const [hour, setHour] = useState<number | null>(null)
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setHour(new Date().getHours()), [])
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 40))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const si = language === 'සිං'
  const t = (en: string, sinhala: string) => (si ? sinhala : en)
  const greeting = hour === null ? '' : hour < 12 ? t('Good morning', 'සුභ උදෑසනක්') : hour < 17 ? t('Good afternoon', 'සුභ දහවලක්') : t('Good evening', 'සුභ සන්ධ්‍යාවක්')

  const done = idx >= cards.length
  const card = cards[Math.min(idx, cards.length - 1)]
  const answer = (saysScam: boolean) => {
    if (picked !== null) return
    setPicked(saysScam)
    if (saysScam === card.scam) setScore((s) => s + 1)
  }
  const nextCard = () => { setIdx((i) => i + 1); setPicked(null) }
  const restart = () => { setIdx(0); setPicked(null); setScore(0) }

  const switchMode = (mode: 'login' | 'signup') => {
    setAuthMode(mode)
    setAuthError('')
    setDraft({ name: '', email: mode === 'login' ? 'demo@cybersafe.lk' : '', password: mode === 'login' ? DEMO_PASSWORD : '' })
  }
  const openAuth = (mode: 'login' | 'signup') => { switchMode(mode); setAuthOpen(true) }
  const enterDemo = () => { setAuthOpen(false); setAuthError(''); onLogin() }

  const submitAuth = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setAuthError('')
    setAuthLoading(true)
    if (authMode === 'signup') {
      const check = checkPassword(draft.password, draft.name, draft.email)
      if (!check.valid) {
        setAuthError(`${t('Please choose a stronger password.', 'කරුණාකර වඩා ශක්තිමත් මුරපදයක් තෝරන්න.')} ${check.firstProblem ? `${t('Missing', 'අඩුපාඩුව')}: ${RULE_LABELS[check.firstProblem][si ? 'si' : 'en']}` : ''}`)
        setAuthLoading(false)
        return
      }
    }
    const payload = authMode === 'signup'
      ? { name: draft.name, email: draft.email, password: draft.password }
      : { email: draft.email, password: draft.password }
    try {
      const response = await fetch(`${API}/api/${authMode}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Something went wrong.')
      if (result.token) sessionStorage.setItem('cybersafe_token', result.token)
      setAuthOpen(false)
      onLogin()
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Unable to connect to CyberSafe.')
    } finally {
      setAuthLoading(false)
    }
  }

  const field = 'h-11 rounded-lg border border-[#e6dcdf] bg-white px-3 text-sm font-normal text-[#1c1115] outline-none focus:border-[#7a1633] focus:ring-2 focus:ring-[#7a1633]/15'
  const mono = 'lk-mono text-[11px] font-medium uppercase tracking-[0.18em]'

  return (
    <main className="lk min-h-screen bg-[#faf7f4] text-[#1c1115]" style={{ fontFamily: "'Inter','Noto Sans Sinhala','Iskoola Pota','Nirmala UI',system-ui,sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&family=Noto+Sans+Sinhala:wght@400;500;600;700&display=swap');
        .lk-display{font-family:'Fraunces','Noto Sans Sinhala','Iskoola Pota',Georgia,serif;letter-spacing:-.01em}
        .lk-mono{font-family:'JetBrains Mono',ui-monospace,Menlo,monospace}
        .lk-hero{background:radial-gradient(900px 620px at 76% 42%,rgba(122,22,51,.55),transparent 62%),radial-gradient(600px 400px at 8% 0%,rgba(242,182,50,.07),transparent 60%),linear-gradient(180deg,#0b0407 0%,#150810 100%)}
        .lk-grid{background-image:linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(ellipse 70% 60% at 70% 42%,#000 25%,transparent 75%);mask-image:radial-gradient(ellipse 70% 60% at 70% 42%,#000 25%,transparent 75%)}
        .lk-rise{opacity:0;animation:lk-rise .9s cubic-bezier(.2,.7,.2,1) forwards}
        .lk-ping{animation:lk-ping 4s ease-out infinite}
        .lk-blink{animation:lk-blink 1.4s steps(2) infinite}
        .lk-glow{animation:lk-glow 3.2s ease-in-out infinite}
        .lk-float{animation:lk-float 6s ease-in-out infinite}
        .lk-scan{animation:lk-scan 6s linear infinite}
        .lk-marquee{animation:lk-marquee 44s linear infinite}
        .lk-marquee:hover{animation-play-state:paused}
        .lk-card{transition:transform .35s,box-shadow .35s,border-color .35s}
        .lk-card:hover{transform:translateY(-4px);box-shadow:0 22px 44px -18px rgba(122,22,51,.28);border-color:#7a1633}
        .lk-card:hover .lk-arrow{transform:translateX(4px)}
        .lk-arrow{transition:transform .25s}
        .lk-reveal{opacity:0;transform:translateY(28px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
        .lk-in{opacity:1;transform:none}
        .lk-drive{animation:lk-drive 14s linear infinite}
        .lk-safe{animation:lk-pass 12s linear infinite}
.lk-threat{animation:lk-block 9s linear infinite}
@keyframes lk-pass{
  0%{transform:translateX(-8vw);opacity:0;background-color:#e3b04b;box-shadow:0 0 10px #e3b04b}
  6%{opacity:1}
  46%{background-color:#e3b04b;box-shadow:0 0 10px #e3b04b}
  54%{background-color:#5ee0d0;box-shadow:0 0 12px #5ee0d0}
  94%{opacity:1}
  100%{transform:translateX(104vw);opacity:0;background-color:#5ee0d0;box-shadow:0 0 12px #5ee0d0}
}
@keyframes lk-block{
  0%{transform:translateX(-8vw) scale(1);opacity:0}
  6%{opacity:1}
  46%{transform:translateX(47vw) scale(1);opacity:1}
  50%{transform:translateX(49vw) scale(2.4,1.8);opacity:1}
  56%{transform:translateX(50vw) scale(.1);opacity:0}
  100%{transform:translateX(50vw) scale(.1);opacity:0}
}
.lk-wheel{transform-box:fill-box;transform-origin:center;animation:lk-spin .6s linear infinite}
.lk-lane{background-image:repeating-linear-gradient(90deg,rgba(227,176,75,.55) 0 28px,transparent 28px 56px);animation:lk-lane 1.2s linear infinite}
.lk-drift{animation:lk-drift 16s linear infinite}
.lk-hover{animation:lk-hover 2.4s ease-in-out infinite}
.lk-thrust{transform-box:fill-box;transform-origin:center;animation:lk-thrust .5s ease-in-out infinite alternate}
.lk-hero-light{--gx:50%;--gy:86%;background:radial-gradient(720px 640px at var(--gx) var(--gy),rgba(122,22,51,.85) 0%,rgba(122,22,51,.5) 34%,rgba(122,22,51,.16) 62%,transparent 80%),radial-gradient(520px 380px at 4% 0%,rgba(227,176,75,.2),transparent 62%),#faf7f4}
.lk-hero-light{background:radial-gradient(520px 380px at 4% 0%,rgba(227,176,75,.2),transparent 62%),#faf7f4}
@keyframes lk-hover{50%{transform:translateY(-5px)}}
@keyframes lk-thrust{from{transform:scaleX(.7);opacity:.6}to{transform:scaleX(1.15);opacity:1}}
@keyframes lk-drive{from{transform:translateX(-260px)}to{transform:translateX(calc(100vw + 40px))}}
@keyframes lk-spin{to{transform:rotate(360deg)}}
@keyframes lk-lane{to{background-position:-56px 0}}
@keyframes lk-drift{from{transform:translateX(-200px)}to{transform:translateX(calc(100vw + 200px))}}
.lk-bg-grid{background-color:#faf7f4;background-image:radial-gradient(700px 360px at 92% 0%,rgba(122,22,51,.09),transparent 65%),radial-gradient(500px 300px at 0% 100%,rgba(227,176,75,.14),transparent 65%),linear-gradient(rgba(122,22,51,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(122,22,51,.05) 1px,transparent 1px);background-size:auto,auto,56px 56px,56px 56px}
.lk-bg-dots{background-color:#fff;background-image:radial-gradient(600px 320px at 8% 0%,rgba(227,176,75,.14),transparent 65%),radial-gradient(rgba(122,22,51,.16) 1px,transparent 1.2px);background-size:auto,22px 22px}
        @keyframes lk-ping{0%{transform:scale(.2);opacity:.6}100%{transform:scale(1);opacity:0}}
        .lk-stride{animation:lk-drive 26s linear infinite}
.lk-bob{animation:lk-bob .9s ease-in-out infinite}
.lk-leg-a{transform-origin:51.5px 90px;animation:lk-leg 1.8s ease-in-out infinite}
.lk-leg-b{transform-origin:69.5px 90px;animation:lk-leg 1.8s ease-in-out infinite;animation-delay:-.9s}
.lk-arm-a{transform-origin:84px 42px;animation:lk-arm 1.8s ease-in-out infinite}
.lk-arm-b{transform-origin:38px 42px;animation:lk-arm 1.8s ease-in-out infinite;animation-delay:-.9s}
@keyframes lk-bob{0%,100%{transform:translateY(5px)}50%{transform:translateY(0)}}
@keyframes lk-leg{0%,100%{transform:rotate(-24deg)}50%{transform:rotate(24deg)}}
@keyframes lk-arm{0%,100%{transform:rotate(-20deg)}50%{transform:rotate(20deg)}}
        @keyframes lk-blink{50%{opacity:.15}}
        @keyframes lk-glow{0%,100%{opacity:.25}50%{opacity:1}}
        @keyframes lk-rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
        @keyframes lk-float{50%{transform:translateY(-10px)}}
        @keyframes lk-scan{from{transform:translateY(-10%)}to{transform:translateY(110%)}}
        @keyframes lk-marquee{to{transform:translateX(-50%)}}
        @media (prefers-reduced-motion:reduce){.lk-float,.lk-ping,.lk-blink,.lk-glow,.lk-scan,.lk-marquee{animation:none}.lk-rise,.lk-reveal{opacity:1;transform:none;animation:none;transition:none}.lk-card:hover{transform:none}}
        .lk :focus-visible{outline:3px solid #e3b04b;outline-offset:2px}
      `}</style>

      {/* Navigation */}
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-[#e3b04b]/25 bg-[#7a1633] shadow-[0_4px_20px_-8px_rgba(42,12,20,.5)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3.5 lg:px-10">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg border border-[#e3b04b]/50 bg-[#7a1633] text-[#f2c466]"><ShieldCheck className="size-5" /></span>
            <span><span className="lk-display block text-lg font-bold leading-none text-white">CyberSafe</span><span className={`${mono} mt-1 block text-[9px] text-[#e3b04b]`}>{t('Sri Lanka', 'ශ්‍රී ලංකා')}</span></span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-white/70 lg:flex">
            <a href="#skills" className="transition-colors hover:text-white">{t('Learning paths', 'ඉගෙනුම් මාර්ග')}</a>
            <a href="#try" className="transition-colors hover:text-white">{t('Simulation', 'අනුකරණය')}</a>
            <a href="#verify" className="transition-colors hover:text-white">{t('Verify & report', 'තහවුරු කරන්න')}</a>
            <a href="#why" className="transition-colors hover:text-white">{t('Why CyberSafe', 'CyberSafe ඇයි')}</a>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setLanguage(si ? 'EN' : 'සිං')} className="rounded-md border border-white/25 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10" aria-label="Change language">{si ? 'English' : 'සිංහල'}</button>
            <Button onClick={() => openAuth('login')} className="rounded-md bg-[#e3b04b] px-5 font-semibold text-[#2a0c14] hover:bg-[#f2c466]">{t('Log in', 'ඇතුල් වන්න')}</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="top" className="lk-hero-light relative overflow-hidden pb-16 pt-28 text-[#1c1115]">
  <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-10">
    <div className="py-6">
            <p className={`lk-rise ${mono} text-[#7a1633]`} style={{ animationDelay: '.1s' }}>{t('Cyber awareness platform', 'සයිබර් දැනුවත්භාවය')} · {t('Sri Lanka', 'ශ්‍රී ලංකාව')}</p>
            <h1 className="lk-rise lk-display mt-5 text-[2.5rem] font-semibold leading-[1.1] sm:text-5xl lg:text-[3.6rem]" style={{ animationDelay: '.22s' }}>{t('Cyber safety training, built for Sri Lanka.', 'ශ්‍රී ලංකාවට සරිලන සයිබර් ආරක්ෂණ පුහුණුව.')}</h1>
            <p className="lk-rise mt-6 max-w-xl text-lg leading-8 text-[#4a3a40]" style={{ animationDelay: '.36s' }}>{t('Practical lessons on the SMS, calls and offers Sri Lankans actually receive. Learn to recognise phishing, OTP fraud and online scams, in Sinhala and English.', 'ශ්‍රී ලාංකිකයන්ට සැබවින්ම ලැබෙන SMS, ඇමතුම් සහ දීමනා පිළිබඳ ප්‍රායෝගික පාඩම්. ෆිෂිං, OTP වංචා සහ අන්තර්ජාල වංචා සිංහල සහ ඉංග්‍රීසියෙන් හඳුනාගන්න.')}</p>
            <div className="lk-rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '.5s' }}>
              <Button onClick={() => openAuth('signup')} size="lg" className="h-[52px] rounded-md bg-[#7a1633] px-7 text-base font-semibold text-white hover:bg-[#5e0f2a]">{t('Start learning free', 'නොමිලේ ඉගෙනීම අරඹන්න')} <ArrowRight data-icon="inline-end" /></Button>
              <a href="#try" className="inline-flex h-[52px] items-center justify-center rounded-md border border-[#7a1633]/40 px-7 text-base font-semibold text-[#7a1633] transition-colors hover:bg-[#7a1633]/10">{t('Try the simulation', 'අනුකරණය උත්සාහ කරන්න')}</a>
            </div>
            <div className="lk-rise mt-12  grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6" style={{ animationDelay: '.65s' }}>
              {[['06', t('Learning paths', 'ඉගෙනුම් මාර්ග')], ['02', t('Sinhala & English', 'සිංහල සහ ඉංග්‍රීසි')], [t('Free', 'නොමිලේ'), t('To get started', 'ආරම්භයට')]].map(([n, l]) => <div key={l}><p className="lk-display text-3xl font-semibold text-[#f2c466]">{n}</p><p className="mt-1 text-xs leading-5 text-black/65">{l}</p></div>)}
            </div>
            {greeting && <p className="lk-rise mt-8 text-sm text-white/45" style={{ animationDelay: '.8s' }}>ආයුබෝවන් · {greeting}</p>}
          </div>

          <div className="lk-rise relative mx-auto w-full max-w-[820px] lg:mx-0 lg:ml-auto" style={{ animationDelay: '.4s' }}>
  <div
    aria-hidden="true"
    className="pointer-events-none absolute left-1/2 top-1/2 h-[140%] w-[125%] -translate-x-1/2 -translate-y-1/2"
    style={{ background: 'radial-gradient(closest-side, rgba(122,22,51,.85) 0%, rgba(122,22,51,.5) 38%, rgba(122,22,51,.14) 70%, transparent 100%)' }}
  />
  <img
    src="/hero-learners (1).png"
    alt={t('Sri Lankans of every age learning to stay safe online', 'සෑම වයසකම ශ්‍රී ලාංකිකයන් අන්තර්ජාලයේ ආරක්ෂිතව සිටීමට ඉගෙන ගනී')}
    className="relative block w-full select-none drop-shadow-[0_24px_28px_rgba(74,13,32,.35)]"
    style={{ WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)' }}
    draggable={false}
  />
</div>
        </div>
        
      </section>

      {/* Threat ticker */}
      <div className="overflow-hidden border-y border-[#e3b04b]/30 bg-[#7a1633] py-3 text-white" aria-label={t('Common scams in Sri Lanka', 'ශ්‍රී ලංකාවේ පොදු වංචා')}>
        <div className="lk-marquee flex w-max gap-10 whitespace-nowrap text-sm font-medium">
          <span className={`${mono} text-[#f2c466]`}>{t('Common in Sri Lanka', 'ශ්‍රී ලංකාවේ පොදු')}</span>
          {[...ticker, ...ticker].map(([en, sin], i) => <span key={i} className="flex items-center gap-10"><span>{si ? sin : en}</span><span aria-hidden="true" className="text-[#e3b04b]">◆</span></span>)}
        </div>
      </div>

      {/* How it works */}
      <section className="lk-bg-grid px-6 py-24"><div className="mx-auto max-w-6xl">
        <Reveal>
          <p className={`${mono} text-[#7a1633]`}>{t('How it works', 'ක්‍රියා කරන ආකාරය')}</p>
          <h2 className="lk-display mt-3 text-3xl font-semibold text-[#1c1115] sm:text-4xl">{t('Three steps from unsure to confident', 'සැකයෙන් විශ්වාසයට පියවර තුනක්')}</h2>
        </Reveal>
        <div className="mt-14 grid gap-0 overflow-hidden rounded-2xl border border-[#e6dcdf] bg-white md:grid-cols-3 md:divide-x md:divide-[#e6dcdf]">
          {steps.map((st, i) => { const Icon = st.icon; return (
            <Reveal key={st.en} delay={i * 140} className="p-8">
              <div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-lg bg-[#7a1633] text-white"><Icon className="size-6" /></span><span className="lk-mono text-sm text-[#b9a3aa]">0{i + 1}</span></div>
              <h3 className="lk-display mt-6 text-xl font-semibold">{si ? st.si : st.en}</h3>
              <p className="mt-2 leading-7 text-[#6b5a60]">{si ? st.bSi : st.bEn}</p>
            </Reveal>) })}
        </div>
        </div>
      </section>

      {/* Learning paths */}
      <section id="skills" className="lk-bg-dots relative scroll-mt-16 overflow-hidden border-y border-[#eadfe2] px-6 py-24">
  <div className="pointer-events-none absolute -right-4 top-8 hidden h-[420px] w-[140px] opacity-30 xl:block" aria-hidden="true"><LotusTower id="lt3" /></div>
  <div className="relative mx-auto max-w-6xl">
  
          <Reveal>
            <p className={`${mono} text-[#7a1633]`}>{t('Curriculum', 'විෂය නිර්දේශය')}</p>
            <h2 className="lk-display mt-3 text-3xl font-semibold sm:text-4xl">{t('Six things everyone should know', 'සැමට දැනගත යුතු දේවල් හයක්')}</h2>
            <p className="mt-3 max-w-2xl text-[#6b5a60]">{t('Each path starts from a scam Sri Lankans really see, then teaches the habit that stops it.', 'එක් එක් මාර්ගය ආරම්භ වන්නේ ශ්‍රී ලාංකිකයන් සැබවින්ම දකින වංචාවකිනි, පසු එය නවත්වන පුරුද්ද උගන්වයි.')}</p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {paths.map((p, i) => { const Icon = p.icon; return (
              <Reveal key={p.en} delay={(i % 3) * 110}>
                <div className="lk-card flex h-full flex-col rounded-2xl border border-[#e6dcdf] bg-[#faf7f4] p-6">
                  <div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-lg bg-[#7a1633] text-[#f2c466]"><Icon className="size-6" /></span><span className="lk-mono text-xs text-[#b9a3aa]">{String(i + 1).padStart(2, '0')}</span></div>
                  <h3 className="lk-display mt-5 text-xl font-semibold">{si ? p.si : p.en}</h3>
                  <p className={`${mono} mt-3 text-[9px] text-[#a8802a]`}>{t('Seen in Sri Lanka', 'ශ්‍රී ලංකාවේ දකින')}</p>
                  <p className="mt-1.5 flex-1 border-l-2 border-[#e3b04b] pl-3 leading-7 text-[#3d2a30]">{si ? p.exSi : p.exEn}</p>
                  <button onClick={() => openAuth('signup')} className="mt-5 flex items-center gap-2 text-left text-sm font-semibold text-[#7a1633]">{t('Start this path', 'මෙම මාර්ගය අරඹන්න')} <ArrowRight className="lk-arrow size-4" /></button>
                </div>
              </Reveal>) })}
          </div>
        </div>
      </section>

      {/* Simulation */}
      <section id="try" className="lk-hero relative scroll-mt-6 overflow-hidden px-6 py-24 text-white">
  <div className="lk-grid absolute inset-0" aria-hidden="true" />
  <div className="relative mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <p className={`${mono} text-[#7a1633]`}>{t('Simulation', 'අනුකරණය')}</p>
            <h2 className="lk-display mt-3 text-3xl font-semibold sm:text-4xl">{t('Test your instincts', 'ඔබේ නිරීක්ෂණය පරීක්ෂා කරන්න')}</h2>
            <p className="mt-3 leading-7 text-[#6b5a60]">{t('Read the message, then make the call. No penalty, just learning. Four checks to run before you act:', 'පණිවිඩය කියවා තීරණය කරන්න. දඬුවමක් නැත, ඉගෙනීම පමණි. ක්‍රියා කිරීමට පෙර පරීක්ෂා කළ යුතු දේවල් හතරක්:')}</p>
            <ul className="mt-6 space-y-3">{checks.map(([en, sin], i) => <li key={en} className="flex items-start gap-3"><span className="lk-mono mt-0.5 grid size-6 shrink-0 place-items-center rounded bg-[#7a1633] text-[11px] text-[#f2c466]">{i + 1}</span><span className="leading-7 text-[#3d2a30]">{si ? sin : en}</span></li>)}</ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-white/10 bg-[#120709] p-6 text-white shadow-[0_30px_60px_-24px_rgba(18,7,9,.6)] sm:p-8">
              {!done ? <>
                <div className="flex items-center justify-between"><span className={`${mono} text-[#e3b04b]`}>{t('Message', 'පණිවිඩය')} {idx + 1} / {cards.length}</span><span className={`${mono} text-white/60`}>{t('Score', 'ලකුණු')} {score}</span></div>
                <div className="mt-2 h-1 overflow-hidden rounded bg-white/10"><div className="h-full bg-[#e3b04b] transition-all duration-500" style={{ width: `${(idx / cards.length) * 100}%` }} /></div>
                <p className="mt-6 rounded-xl border border-white/10 bg-white/[0.05] p-5 text-lg leading-8 text-white/90">{si ? card.si : card.en}</p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[true, false].map((isScam) => {
                    const chosen = picked === isScam
                    const right = picked !== null && card.scam === isScam
                    return <button key={String(isScam)} disabled={picked !== null} onClick={() => answer(isScam)} className={`h-14 rounded-lg border text-base font-semibold transition-colors ${right ? 'border-[#3ddc97] bg-[#3ddc97]/15 text-[#7ff0bd]' : chosen ? 'border-[#ff6b6b] bg-[#ff6b6b]/15 text-[#ff9a9a]' : 'border-white/20 text-white hover:bg-white/10'}`}>{isScam ? t('Scam', 'වංචාවක්') : t('Safe', 'ආරක්ෂිතයි')}</button>
                  })}
                </div>
                {picked !== null && <div role="status" className="mt-5">
                  <p className={`font-semibold ${picked === card.scam ? 'text-[#7ff0bd]' : 'text-[#ff9a9a]'}`}>{picked === card.scam ? t('Well spotted.', 'හොඳින් හඳුනාගත්තා.') : t('Not this time.', 'මෙවර නොවේ.')}</p>
                  <p className="mt-1 leading-7 text-white/80">{si ? card.whySi : card.whyEn}</p>
                  <Button onClick={nextCard} className="mt-4 rounded-md bg-[#e3b04b] px-6 font-semibold text-[#2a0c14] hover:bg-[#f2c466]">{idx === cards.length - 1 ? t('See my result', 'මගේ ප්‍රතිඵලය බලන්න') : t('Next message', 'ඊළඟ පණිවිඩය')} <ArrowRight data-icon="inline-end" /></Button>
                </div>}
              </> : <div className="py-8 text-center">
                <p className="lk-display text-5xl font-semibold text-[#f2c466]">{score} / {cards.length}</p>
                <p className="mx-auto mt-4 max-w-md leading-7 text-white/80">{score >= 3 ? t('You have a sharp eye. Keep it up with the full learning paths.', 'ඔබට හොඳ නිරීක්ෂණ හැකියාවක් ඇත. සම්පූර්ණ ඉගෙනුම් මාර්ග සමඟ දිගටම කරගෙන යන්න.') : t('A few of these are easy to miss. The lessons walk through each one.', 'මේවායින් සමහරක් මග හැරීම පහසුය. පාඩම්වලින් එක් එක් අවස්ථාව පැහැදිලි කෙරේ.')}</p>
                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Button onClick={() => openAuth('signup')} className="rounded-md bg-[#e3b04b] px-6 font-semibold text-[#2a0c14] hover:bg-[#f2c466]">{t('Create a free account', 'නොමිලේ ගිණුමක් සාදන්න')}</Button>
                  <Button onClick={restart} variant="outline" className="rounded-md border-white/25 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white"><RotateCcw data-icon="inline-start" /> {t('Play again', 'නැවත සෙල්ලම් කරන්න')}</Button>
                </div>
              </div>}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Verify & report */}
      <section id="verify" className="lk-bg-grid scroll-mt-16 border-y border-[#eadfe2] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className={`${mono} text-[#7a1633]`}>{t('Verify & report', 'තහවුරු කරන්න සහ වාර්තා කරන්න')}</p>
            <h2 className="lk-display mt-3 text-3xl font-semibold sm:text-4xl">{t('Know where to check before you trust', 'විශ්වාස කිරීමට පෙර පරීක්ෂා කළ යුත්තේ කොතැනද')}</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sources.map((s, i) => { const Icon = s.icon; return (
              <Reveal key={s.tEn} delay={i * 100}>
                <div className="h-full rounded-2xl border border-[#e6dcdf] bg-[#faf7f4] p-6">
                  <span className="grid size-11 place-items-center rounded-lg border border-[#7a1633]/25 text-[#7a1633]"><Icon className="size-5" /></span>
                  <h3 className="lk-display mt-4 text-lg font-semibold">{si ? s.tSi : s.tEn}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#6b5a60]">{si ? s.bSi : s.bEn}</p>
                </div>
              </Reveal>) })}
          </div>
          <p className="mt-6 text-xs leading-6 text-[#8a757b]">{t('CyberSafe is an independent learning project and is not affiliated with the organisations named above.', 'CyberSafe යනු ස්වාධීන ඉගෙනුම් ව්‍යාපෘතියකි; ඉහත සඳහන් ආයතන සමඟ සම්බන්ධයක් නැත.')}</p>
        </div>
      </section>

      {/* Why */}
      <section id="why" className="scroll-mt-16 relative overflow-hidden bg-[#4a0d20] px-6 py-24 text-white">
        <div className="lk-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl">
          <Reveal><p className={`${mono} text-[#e3b04b]`}>{t('Why CyberSafe', 'CyberSafe ඇයි')}</p><h2 className="lk-display mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">{t('Training that feels like home, not a foreign manual', 'විදේශීය අත්පොතක් නොව, අපේම දෙයක් වගේ පුහුණුවක්')}</h2></Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 md:grid-cols-3">
            {([
              [Globe2, t('In your language', 'ඔබේ භාෂාවෙන්'), t('Switch between Sinhala and English any time. Your progress stays the same.', 'ඕනෑම වේලාවක සිංහල සහ ඉංග්‍රීසි අතර මාරු වන්න. ඔබේ ප්‍රගතිය නොවෙනස්ව පවතී.')],
              [Compass, t('Examples from home', 'අපේ රටෙන් උදාහරණ'), t('Rupee amounts, local bills and familiar scams, not stories from far away.', 'රුපියල් ගණන්, දේශීය බිල්පත් සහ හුරුපුරුදු වංචා, දුර රටවල කතා නොවේ.')],
              [ShieldCheck, t('No jargon, no blame', 'වචන ජාලයක් නැත, දොස් පැවරීමක් නැත'), t('Anyone can be tricked. Lessons are calm and explain the safer choice.', 'ඕනෑම කෙනෙකුට රැවටිය හැක. පාඩම් සන්සුන් වන අතර ආරක්ෂිත තේරීම පැහැදිලි කරයි.')],
            ] as [LucideIcon, string, string][]).map(([Icon, title, body], k) => (
              <Reveal key={k} delay={k * 120} className="bg-[#4a0d20] p-8"><span className="grid size-12 place-items-center rounded-lg border border-[#e3b04b]/50 text-[#f2c466]"><Icon className="size-6" /></span><h3 className="lk-display mt-5 text-xl font-semibold">{title}</h3><p className="mt-2 leading-7 text-white/75">{body}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="lk-hero relative overflow-hidden px-6 pb-40 pt-24 text-white sm:pb-52">
        <div className="relative mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="lk-display text-3xl font-semibold sm:text-4xl">{t('Your first lesson takes a few minutes.', 'ඔබේ පළමු පාඩමට විනාඩි කිහිපයක් පමණි.')}</h2>
            <p className="mx-auto mt-4 max-w-xl leading-8 text-white/75">{t('Create a free account and start with the scams closest to your daily life.', 'නොමිලේ ගිණුමක් සාදා ඔබේ එදිනෙදා ජීවිතයට සමීපතම වංචාවලින් ආරම්භ කරන්න.')}</p>
            <Button onClick={() => openAuth('signup')} size="lg" className="mt-8 h-[52px] rounded-md bg-[#e3b04b] px-8 text-base font-semibold text-[#2a0c14] hover:bg-[#f2c466]">{t('Create a free account', 'නොමිලේ ගිණුමක් සාදන්න')} <ArrowRight data-icon="inline-end" /></Button>
          </Reveal>
        </div>
        <ThreatStream className="absolute inset-x-0 bottom-0 h-36" />
      </section>

      {/* Footer */}
      <footer className="relative overflow-hidden border-t border-[#e3b04b]/25 bg-[#0b0407] text-white">
        <div className="pointer-events-none absolute -bottom-6 right-6 hidden h-[420px] w-[140px] opacity-30 md:block"><LotusTower id="lt2" /></div>
        <div className="relative mx-auto max-w-7xl px-6 pt-16 lg:px-10">
          <div className="grid gap-10 sm:grid-cols-3 md:pr-40">
            <div><h4 className={`${mono} text-[#e3b04b]`}>{t('Quick links', 'ඉක්මන් සබැඳි')}</h4><ul className="mt-5 space-y-3 text-white/75">{[['#skills', t('Learning paths', 'ඉගෙනුම් මාර්ග')], ['#try', t('Simulation', 'අනුකරණය')], ['#verify', t('Verify & report', 'තහවුරු කරන්න')], ['#why', t('Why CyberSafe', 'CyberSafe ඇයි')]].map(([h, l]) => <li key={h}><a href={h} className="hover:text-white hover:underline">{l}</a></li>)}</ul></div>
            <div><h4 className={`${mono} text-[#e3b04b]`}>{t('Learning paths', 'ඉගෙනුම් මාර්ග')}</h4><ul className="mt-5 space-y-3 text-white/75">{paths.map((p) => <li key={p.en}><a href="#skills" className="hover:text-white hover:underline">{si ? p.si : p.en}</a></li>)}</ul></div>
            <div><h4 className={`${mono} text-[#e3b04b]`}>{t('Get started', 'ආරම්භ කරන්න')}</h4><ul className="mt-5 space-y-3 text-white/75"><li><button onClick={() => openAuth('login')} className="hover:text-white hover:underline">{t('Log in', 'ඇතුල් වන්න')}</button></li><li><button onClick={() => openAuth('signup')} className="hover:text-white hover:underline">{t('Create a free account', 'නොමිලේ ගිණුමක් සාදන්න')}</button></li></ul></div>
          </div>
          <p aria-hidden="true" className="lk-display mt-14 select-none text-center text-[15vw] font-bold leading-none text-transparent sm:text-[7vw]" style={{ WebkitTextStroke: '2.5px #e3b04b' }}>CyberSafe</p>
          <div className="mt-6 border-t border-white/15 py-5 text-center text-sm text-white/60">{t('Made with care in Sri Lanka. For learning only: never share your real OTP or passwords here.', 'ශ්‍රී ලංකාවේදී ආදරයෙන් සාදන ලදී. ඉගෙනීම සඳහා පමණි: ඔබේ සැබෑ OTP හෝ මුරපද මෙහි කිසිවිටෙක බෙදා නොගන්න.')}</div>
        </div>
      </footer>
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className={`fixed bottom-6 right-6 z-40 grid size-12 place-items-center rounded-full border border-[#e3b04b]/60 bg-[#7a1633] text-[#f2c466] shadow-lg transition-all ${scrolled ? 'opacity-100' : 'pointer-events-none opacity-0'}`}><ArrowUp className="size-5" /></button>

      {/* Auth dialog */}
      {authOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0407]/70 p-5 backdrop-blur-sm"><div role="dialog" aria-modal="true" aria-labelledby="login-title" className="relative w-full max-w-md rounded-2xl border border-[#e3b04b]/30 bg-white p-7 shadow-2xl">
        <button onClick={() => setAuthOpen(false)} className="absolute right-5 top-5 flex size-8 items-center justify-center rounded-full text-[#7a1633] hover:bg-[#faf0f2]" aria-label="Close login"><X className="size-4" /></button>
        <div className="flex size-11 items-center justify-center rounded-lg bg-[#7a1633] text-[#f2c466]"><ShieldCheck className="size-5" /></div>
        <h2 id="login-title" className="lk-display mt-5 text-2xl font-semibold text-[#1c1115]">{authMode === 'login' ? t('Welcome back', 'නැවත සාදරයෙන් පිළිගනිමු') : t('Start learning safely', 'ආරක්ෂිතව ඉගෙනීම අරඹන්න')}</h2>
        <p className="mt-2 text-sm leading-6 text-[#6b5a60]">{authMode === 'login' ? t('Continue your journey toward safer digital habits.', 'ආරක්ෂිත ඩිජිටල් පුරුදු කරා ඔබේ ගමන දිගටම කරගෙන යන්න.') : t('Create your free CyberSafe account and begin your first lesson.', 'ඔබේ නොමිලේ CyberSafe ගිණුම සාදා පළමු පාඩම අරඹන්න.')}</p>
        <form onSubmit={submitAuth} className="mt-6 flex flex-col gap-4">
          {authMode === 'signup' && <label className="flex flex-col gap-2 text-xs font-semibold text-[#3d2a30]">{t('Your name', 'ඔබේ නම')}<input required name="name" type="text" value={draft.name} onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))} autoComplete="name" placeholder="Nimal Perera" className={field} /></label>}
          <label className="flex flex-col gap-2 text-xs font-semibold text-[#3d2a30]">{t('Email address', 'ඊමේල් ලිපිනය')}<input required name="email" type="email" value={draft.email} onChange={(event) => setDraft((current) => ({ ...current, email: event.target.value }))} autoComplete="email" placeholder="you@example.com" className={field} /></label>
          <PasswordField label={t('Password', 'මුරපදය')} placeholder={authMode === 'signup' ? t('Create a strong password', 'ශක්තිමත් මුරපදයක් සාදන්න') : t('Enter your password', 'ඔබේ මුරපදය ඇතුළත් කරන්න')} className={field} signup={authMode === 'signup'} name={draft.name} email={draft.email} si={si} value={draft.password} onValueChange={(password) => setDraft((current) => ({ ...current, password }))} />
          {authError && <p role="alert" className="rounded-lg bg-[#fde3df] px-3 py-2 text-xs font-semibold text-[#a3342a]">{authError}</p>}
          <Button type="submit" disabled={authLoading} className="mt-2 h-11 rounded-md bg-[#7a1633] font-semibold text-white hover:bg-[#5e0f2a]">{authLoading ? t('Connecting...', 'සම්බන්ධ වෙමින්...') : authMode === 'login' ? t('Log in', 'ඇතුල් වන්න') : t('Create account', 'ගිණුම සාදන්න')} <ArrowRight data-icon="inline-end" /></Button>
        </form>
        <p className="mt-5 text-center text-xs text-[#6b5a60]">{authMode === 'login' ? t('New to CyberSafe?', 'CyberSafe වලට අලුත්ද?') : t('Already have an account?', 'දැනටමත් ගිණුමක් තිබේද?')} <button type="button" onClick={() => switchMode(authMode === 'login' ? 'signup' : 'login')} className="font-semibold text-[#7a1633] underline underline-offset-2">{authMode === 'login' ? t('Create a free account', 'නොමිලේ ගිණුමක් සාදන්න') : t('Log in instead', 'ඒ වෙනුවට ඇතුල් වන්න')}</button></p>
      </div></div>}
    </main>
  )
}

export default CyberSafeLanding