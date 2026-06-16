// Demo-only persistence layer backed by localStorage.
// NOTE: This is a frontend demo. Real exams must keep answers and scoring on a
// secure backend; localStorage can be read/edited by the student.

import type { ExamCategory, ExamOption } from './exam-questions'

export const STORAGE_KEYS = {
  student: 'exam_student',
  attempt: 'exam_attempt',
  answers: 'exam_answers',
  warnings: 'exam_warnings',
  submitted: 'exam_submitted',
} as const

export type Student = {
  fullName: string
  email: string
  phone: string
  highestDegree: string
  passoutYear: string
  heardAboutUs: string  
  category: ExamCategory
}

export type AttemptStatus = 'not-started' | 'started' | 'submitted'

export type Attempt = {
  startedAt: number | null
  submittedAt: number | null
  status: AttemptStatus
  currentQuestionIndex: number
  totalQuestions: number
  score: number
}

export type Answer = {
  questionId: string
  questionIndex: number
  selectedOption: ExamOption | null
  answeredAt: number
  timeTakenSeconds: number
}

export type ExamStudent = {
  fullName: string
  email: string
  phone: string
  highestDegree: string
  passoutYear: string
  heardAboutUs: string
  category: ExamCategory
}

const isBrowser = () => typeof window !== 'undefined'

function read<T>(key: string): T | null {
  if (!isBrowser()) return null
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

function write<T>(key: string, value: T): void {
  if (!isBrowser()) return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore quota / serialization errors in this demo.
  }
}

/* ----------------------------- Student ----------------------------- */
export function saveStudent(student: Student): void {
  write(STORAGE_KEYS.student, student)
}

export function getStudent(): Student | null {
  return read<Student>(STORAGE_KEYS.student)
}

/* ----------------------------- Attempt ----------------------------- */
export function startAttempt(totalQuestions: number): Attempt {
  const attempt: Attempt = {
    startedAt: Date.now(),
    submittedAt: null,
    status: 'started',
    currentQuestionIndex: 0,
    totalQuestions,
    score: 0,
  }
  write(STORAGE_KEYS.attempt, attempt)
  return attempt
}

export function getAttempt(): Attempt | null {
  return read<Attempt>(STORAGE_KEYS.attempt)
}

export function updateAttempt(patch: Partial<Attempt>): Attempt | null {
  const current = getAttempt()
  if (!current) return null
  const next = { ...current, ...patch }
  write(STORAGE_KEYS.attempt, next)
  return next
}

export function setCurrentQuestionIndex(index: number): void {
  updateAttempt({ currentQuestionIndex: index })
}

/* ----------------------------- Answers ----------------------------- */
export function getAnswers(): Record<string, Answer> {
  return read<Record<string, Answer>>(STORAGE_KEYS.answers) ?? {}
}

export function saveAnswer(answer: Answer): void {
  const answers = getAnswers()
  answers[answer.questionId] = answer
  write(STORAGE_KEYS.answers, answers)
}

/* ----------------------------- Warnings ----------------------------- */
export function getWarnings(): number {
  return read<number>(STORAGE_KEYS.warnings) ?? 0
}

export function addWarning(): number {
  const next = getWarnings() + 1
  write(STORAGE_KEYS.warnings, next)
  return next
}

/* ----------------------------- Submission ----------------------------- */
export function isSubmitted(): boolean {
  return read<boolean>(STORAGE_KEYS.submitted) === true
}

export function submitExam(score: number): Attempt | null {
  write(STORAGE_KEYS.submitted, true)
  return updateAttempt({
    status: 'submitted',
    submittedAt: Date.now(),
    score,
  })
}

/* ----------------------------- Reset ----------------------------- */
export function resetExam(): void {
  if (!isBrowser()) return
  Object.values(STORAGE_KEYS).forEach((key) => {
    window.localStorage.removeItem(key)
  })
}
