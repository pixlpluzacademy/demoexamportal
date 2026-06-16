'use client'

/*
 * Anti-cheating note (demo):
 * The protections below (fullscreen, tab/blur detection, disabling copy/paste,
 * right-click, shortcuts, and back-navigation) are BROWSER-LEVEL ONLY. They
 * meaningfully reduce casual cheating but CANNOT fully prevent cheating on a
 * personal device (a determined user can use another device, a phone, disable
 * JavaScript, etc.). Real proctoring requires server-side checks, identity
 * verification, and/or human/AI invigilation.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AlertTriangle, Clock, Timer } from 'lucide-react'
import {
  getQuestionsByCategory,
  type ExamOption,
  type ExamQuestion,
  getCategoryName,
} from '@/lib/demo/exam-questions'
import {
  getAnswers,
  getAttempt,
  getStudent,
  isSubmitted,
  saveAnswer,
  setCurrentQuestionIndex,
  submitExam,
  addWarning,
  type Student,
} from '@/lib/demo/exam-storage'

const QUESTION_SECONDS = 60
const TOTAL_SECONDS = 50 * 60
const MAX_WARNINGS = 3
const WARNING_TEXT =
  'Warning: Leaving the exam screen is not allowed. Your exam may be auto-submitted.'

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function ExamPage() {
  const router = useRouter()

  const [ready, setReady] = useState(false)
  const [student, setStudent] = useState<Student | null>(null)
  const [questions, setQuestions] = useState<ExamQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selected, setSelected] = useState<ExamOption | null>(null)
  const [questionTimeLeft, setQuestionTimeLeft] = useState(QUESTION_SECONDS)
  const [totalTimeLeft, setTotalTimeLeft] = useState(TOTAL_SECONDS)
  const [warnings, setWarnings] = useState(0)
  const [banner, setBanner] = useState<string | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Refs to read the latest values inside interval/event callbacks.
  const submittingRef = useRef(false)
  const currentIndexRef = useRef(0)
  const selectedRef = useRef<ExamOption | null>(null)
  const questionTimeLeftRef = useRef(QUESTION_SECONDS)
  const questionsRef = useRef<ExamQuestion[]>([])
  const goNextRef = useRef<() => void>(() => {})
  const submitRef = useRef<() => void>(() => {})

  /* --------------------------- Scoring + submit --------------------------- */
  const computeScore = useCallback(() => {
    const answers = getAnswers()
    return questionsRef.current.reduce((acc, qn) => {
      return answers[qn.id]?.selectedOption === qn.correctOption ? acc + 1 : acc
    }, 0)
  }, [])

  const handleSubmit = useCallback(() => {
    if (submittingRef.current) return
    submittingRef.current = true
    const score = computeScore()
    submitExam(score)
    if (typeof document !== 'undefined' && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    }
    router.replace('/exam/result')
  }, [computeScore, router])
  submitRef.current = handleSubmit

  /* --------------------------- Advance to next --------------------------- */
  const goNext = useCallback(() => {
    if (submittingRef.current) return
    const idx = currentIndexRef.current
    const qs = questionsRef.current
    const qn = qs[idx]
    if (!qn) return

    // Persist the answer for the current question (may be null = unanswered).
    saveAnswer({
      questionId: qn.id,
      questionIndex: idx,
      selectedOption: selectedRef.current,
      answeredAt: Date.now(),
      timeTakenSeconds: QUESTION_SECONDS - questionTimeLeftRef.current,
    })

    if (idx >= qs.length - 1) {
      handleSubmit()
      return
    }

    const next = idx + 1
    currentIndexRef.current = next
    setCurrentQuestionIndex(next)
    setCurrentIndex(next)
    selectedRef.current = null
    setSelected(null)
    questionTimeLeftRef.current = QUESTION_SECONDS
    setQuestionTimeLeft(QUESTION_SECONDS)
  }, [handleSubmit])
  goNextRef.current = goNext

  /* --------------------------- Answer selection --------------------------- */
  function selectOption(opt: ExamOption) {
    if (submittingRef.current) return
    selectedRef.current = opt
    setSelected(opt)
    const qn = questionsRef.current[currentIndexRef.current]
    if (!qn) return
    // Save immediately so a refresh keeps the choice.
    saveAnswer({
      questionId: qn.id,
      questionIndex: currentIndexRef.current,
      selectedOption: opt,
      answeredAt: Date.now(),
      timeTakenSeconds: QUESTION_SECONDS - questionTimeLeftRef.current,
    })
  }

  /* --------------------------- Initial load / guards --------------------------- */
  useEffect(() => {
    if (isSubmitted()) {
      router.replace('/exam/result')
      return
    }
    const s = getStudent()
    if (!s || !s.category) {
      router.replace('/exam/register')
      return
    }
    const attempt = getAttempt()
    if (!attempt || attempt.status !== 'started' || !attempt.startedAt) {
      router.replace('/exam/instructions')
      return
    }

    const qs = getQuestionsByCategory(s.category)
    questionsRef.current = qs
    setQuestions(qs)
    setStudent(s)

    const idx = Math.min(Math.max(attempt.currentQuestionIndex, 0), qs.length - 1)
    currentIndexRef.current = idx
    setCurrentIndex(idx)

    // Restore any saved selection for the resumed question.
    const saved = getAnswers()[qs[idx].id]?.selectedOption ?? null
    selectedRef.current = saved
    setSelected(saved)

    setWarnings(0)
    setReady(true)
  }, [router])

  /* --------------------------- Total exam timer --------------------------- */
  useEffect(() => {
    if (!ready) return
    const attempt = getAttempt()
    const startedAt = attempt?.startedAt ?? Date.now()
    const endsAt = startedAt + TOTAL_SECONDS * 1000

    const tick = () => {
      const remaining = Math.max(0, Math.round((endsAt - Date.now()) / 1000))
      setTotalTimeLeft(remaining)
      if (remaining <= 0) submitRef.current()
    }
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [ready])

  /* --------------------------- Per-question timer --------------------------- */
  useEffect(() => {
    if (!ready) return
    questionTimeLeftRef.current = QUESTION_SECONDS
    setQuestionTimeLeft(QUESTION_SECONDS)
    const id = window.setInterval(() => {
      setQuestionTimeLeft((t) => {
        const nt = t - 1
        questionTimeLeftRef.current = nt
        if (nt <= 0) {
          window.clearInterval(id)
          goNextRef.current()
          return 0
        }
        return nt
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [ready, currentIndex])

  /* --------------------------- Anti-cheating --------------------------- */
  const registerViolation = useCallback(() => {
    if (submittingRef.current) return
    const count = addWarning()
    setWarnings(count)
    setBanner(WARNING_TEXT)
    if (count >= MAX_WARNINGS) {
      submitRef.current()
    }
  }, [])

  const enterFullscreen = useCallback(() => {
    const el = document.documentElement
    if (el.requestFullscreen) {
      el.requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => setIsFullscreen(false))
    }
  }, [])

  useEffect(() => {
    if (!ready) return

    enterFullscreen()
    setIsFullscreen(Boolean(document.fullscreenElement))

    const prevent = (e: Event) => e.preventDefault()

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      if (e.key === 'F12') {
        e.preventDefault()
        return
      }
      if (e.ctrlKey && e.shiftKey && key === 'i') {
        e.preventDefault()
        return
      }
      if (e.ctrlKey && ['c', 'v', 'x', 's', 'p', 'u'].includes(key)) {
        e.preventDefault()
      }
    }

    const onVisibility = () => {
      if (document.hidden) registerViolation()
    }
    const onBlur = () => registerViolation()
    const onFullscreenChange = () => {
      const fs = Boolean(document.fullscreenElement)
      setIsFullscreen(fs)
      if (!fs) registerViolation()
    }
    const onPopState = () => {
      // Keep the user pinned on the exam page.
      window.history.pushState(null, '', window.location.href)
      setBanner(WARNING_TEXT)
    }
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }

    // Push a state so the first Back press is captured by popstate.
    window.history.pushState(null, '', window.location.href)

    document.addEventListener('contextmenu', prevent)
    document.addEventListener('copy', prevent)
    document.addEventListener('cut', prevent)
    document.addEventListener('paste', prevent)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('visibilitychange', onVisibility)
    document.addEventListener('fullscreenchange', onFullscreenChange)
    window.addEventListener('blur', onBlur)
    window.addEventListener('popstate', onPopState)
    window.addEventListener('beforeunload', onBeforeUnload)

    return () => {
      document.removeEventListener('contextmenu', prevent)
      document.removeEventListener('copy', prevent)
      document.removeEventListener('cut', prevent)
      document.removeEventListener('paste', prevent)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('visibilitychange', onVisibility)
      document.removeEventListener('fullscreenchange', onFullscreenChange)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('beforeunload', onBeforeUnload)
    }
  }, [ready, registerViolation, enterFullscreen])

  if (!ready || !student || questions.length === 0) return null

  const question = questions[currentIndex]
  const progress = ((currentIndex + 1) / questions.length) * 100
  const questionDanger = questionTimeLeft <= 10
  const options: ExamOption[] = ['A', 'B', 'C', 'D']
  const isLast = currentIndex === questions.length - 1

  return (
    <main className="min-h-screen select-none px-4 py-6" onContextMenu={(e) => e.preventDefault()}>
      <div className="mx-auto w-full max-w-3xl">
        {/* Top bar */}
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {getCategoryName(student.category)}
            </p>
            <p className="text-sm font-semibold text-foreground">
              Question {currentIndex + 1} of {questions.length}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-md bg-background px-3 py-1.5">
              <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold tabular-nums text-foreground">
                {formatTime(totalTimeLeft)}
              </span>
              <span className="sr-only">total time remaining</span>
            </div>
            <div
              className={[
                'flex items-center gap-1.5 rounded-md px-3 py-1.5',
                questionDanger ? 'bg-destructive/10' : 'bg-background',
              ].join(' ')}
            >
              <Timer
                className={questionDanger ? 'h-4 w-4 text-destructive' : 'h-4 w-4 text-primary'}
                aria-hidden="true"
              />
              <span
                className={[
                  'text-sm font-semibold tabular-nums',
                  questionDanger ? 'text-destructive' : 'text-foreground',
                ].join(' ')}
              >
                {formatTime(questionTimeLeft)}
              </span>
              <span className="sr-only">time left for this question</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={currentIndex + 1}
            aria-valuemin={1}
            aria-valuemax={questions.length}
          />
        </div>

        {/* Warning banner */}
        {banner && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" />
            <div>
              <p className="font-medium">{banner}</p>
              <p className="mt-0.5 text-xs">
                Violations: {warnings} of {MAX_WARNINGS}
                {!isFullscreen && (
                  <>
                    {' · '}
                    <button
                      type="button"
                      onClick={enterFullscreen}
                      className="font-semibold underline underline-offset-2"
                    >
                      Re-enter fullscreen
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>
        )}

        {/* Question card */}
        <section className="mt-4 rounded-xl border border-border bg-card p-6 shadow-sm">
          <h1 className="text-lg font-semibold leading-relaxed text-foreground text-pretty">
            {question.question}
          </h1>

          <div className="mt-5 flex flex-col gap-3">
            {options.map((opt) => {
              const active = selected === opt
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => selectOption(opt)}
                  aria-pressed={active}
                  className={[
                    'flex items-center gap-3 rounded-lg border-2 p-4 text-left transition',
                    active
                      ? 'border-primary bg-primary/5'
                      : 'border-border bg-card hover:border-primary/40',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'flex h-8 w-8 flex-none items-center justify-center rounded-md text-sm font-bold transition',
                      active
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground',
                    ].join(' ')}
                  >
                    {opt}
                  </span>
                  <span className="text-sm text-foreground text-pretty">
                    {question.options[opt]}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Footer / Next */}
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            {selected
              ? 'Answer saved. You cannot return to this question.'
              : 'Select an answer or it will be marked unanswered.'}
          </p>
          <button
            type="button"
            onClick={() => goNext()}
            className="rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            {isLast ? 'Submit Exam' : 'Next Question'}
          </button>
        </div>
      </div>
    </main>
  )
}
