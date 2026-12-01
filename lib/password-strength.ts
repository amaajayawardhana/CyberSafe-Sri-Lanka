// Password rules for registration. The same rules are enforced on the server (backend/app.py, check_password_strength),
// so this file only gives the learner early, friendly feedback; it is never the only check.
//
// Required (all must pass to register):
//   length >= 8, a lowercase letter, an uppercase letter, a number, a symbol,
//   not a very common password, and not containing the learner's name or email name.
// Strength meter:
//   weak   - a required rule is missing, or the password is common / contains personal details
//   good   - every rule passes
//   strong - every rule passes and the password is 12+ characters

export const MIN_PASSWORD_LENGTH = 8
export const STRONG_PASSWORD_LENGTH = 12

export type RuleKey = 'length' | 'lower' | 'upper' | 'number' | 'symbol' | 'common' | 'personal'
export type StrengthLevel = 'empty' | 'weak' | 'fair' | 'good' | 'strong'

export const RULE_LABELS: Record<RuleKey, { en: string; si: string }> = {
  length: { en: `At least ${MIN_PASSWORD_LENGTH} characters`, si: `අවම වශයෙන් අක්ෂර ${MIN_PASSWORD_LENGTH}ක්` },
  lower: { en: 'A lowercase letter (a-z)', si: 'කුඩා අකුරක් (a-z)' },
  upper: { en: 'An uppercase letter (A-Z)', si: 'ලොකු අකුරක් (A-Z)' },
  number: { en: 'A number (0-9)', si: 'ඉලක්කමක් (0-9)' },
  symbol: { en: 'A symbol such as ! @ # $ %', si: 'සංකේතයක් (! @ # $ %)' },
  common: { en: 'Not a common password', si: 'සාමාන්‍ය මුරපදයක් නොවීම' },
  personal: { en: 'Does not contain your name or email', si: 'ඔබේ නම හෝ ඊමේලය අඩංගු නොවීම' },
}

const COMMON = new Set([
  'password', 'password1', 'password123', 'passw0rd', 'p@ssw0rd', 'p@ssword1', 'qwerty', 'qwerty123', 'qwertyuiop', 'abc123', 'abcd1234',
  '12345678', '123456789', '1234567890', '11111111', '00000000', 'iloveyou', 'welcome', 'welcome1', 'welcome123', 'admin', 'admin123',
  'letmein', 'monkey', 'dragon', 'football', 'baseball', 'sunshine', 'princess', 'login', 'master', 'shadow', 'srilanka', 'srilanka123',
  'colombo', 'colombo123', 'cybersafe', 'cybersafe123', 'learnsafe', 'learnsafe123',
])

const LEET: Record<string, string> = { '@': 'a', '0': 'o', '1': 'i', '!': 'i', '|': 'i', '3': 'e', '$': 's', '5': 's' }

export function isCommonPassword(password: string) {
  const lower = password.toLowerCase()
  const plain = lower.replace(/[^a-z0-9@]/g, '')
  const letters = lower.replace(/[^a-z]/g, '') // "Sunshine#2025" -> "sunshine"
  const leetLetters = [...lower].map((ch) => LEET[ch] ?? ch).join('').replace(/[^a-z]/g, '') // "P@ssw0rd!" -> "password"
  return COMMON.has(plain) || COMMON.has(letters) || COMMON.has(leetLetters) || /^(.)\1+$/.test(letters) || /^(.)\1+$/.test(plain)
}

export function containsPersonalInfo(password: string, name = '', email = '') {
  const lower = password.toLowerCase()
  const pieces = [...name.toLowerCase().split(/[^a-z]+/), email.toLowerCase().split('@')[0].replace(/[^a-z]/g, '')]
  return pieces.some((piece) => piece.length >= 4 && lower.includes(piece))
}

export type PasswordCheck = {
  rules: Record<RuleKey, boolean>
  valid: boolean
  level: StrengthLevel
  score: number // 0-4, drives the meter bar
  firstProblem: RuleKey | null
}

export function checkPassword(password: string, name = '', email = ''): PasswordCheck {
  const rules: Record<RuleKey, boolean> = {
    length: password.length >= MIN_PASSWORD_LENGTH,
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9\s]/.test(password),
    common: password.length > 0 && !isCommonPassword(password),
    personal: password.length > 0 && !containsPersonalInfo(password, name, email),
  }
  const order: RuleKey[] = ['length', 'lower', 'upper', 'number', 'symbol', 'common', 'personal']
  const firstProblem = order.find((key) => !rules[key]) ?? null
  const valid = firstProblem === null
  if (!password) return { rules, valid: false, level: 'empty', score: 0, firstProblem: 'length' }
  const variety = [rules.lower, rules.upper, rules.number, rules.symbol].filter(Boolean).length
  // Looks complex but is common or contains personal details -> only "fair"; missing basics -> "weak".
  const level: StrengthLevel = valid ? (password.length >= STRONG_PASSWORD_LENGTH ? 'strong' : 'good') : variety >= 3 && rules.length ? 'fair' : 'weak'
  const score = { empty: 0, weak: 1, fair: 2, good: 3, strong: 4 }[level]
  return { rules, valid, level, score, firstProblem }
}

export const LEVEL_LABELS: Record<StrengthLevel, { en: string; si: string }> = {
  empty: { en: '', si: '' },
  weak: { en: 'Weak', si: 'දුර්වල' },
  fair: { en: 'Fair', si: 'මධ්‍යම' },
  good: { en: 'Good', si: 'හොඳයි' },
  strong: { en: 'Strong', si: 'ශක්තිමත්' },
}
