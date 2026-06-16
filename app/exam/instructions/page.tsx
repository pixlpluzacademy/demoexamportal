'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Clock,
  ListChecks,
  ShieldAlert,
  Ban,
  Maximize,
  Check,
} from 'lucide-react'
import { getCategoryName } from '@/lib/demo/exam-questions'
import {
  getStudent,
  isSubmitted,
  startAttempt,
  type Student,
} from '@/lib/demo/exam-storage'

const TOTAL_QUESTIONS = 50

export default function InstructionsPage() {
  const router = useRouter()
  const [student, setStudent] = useState<Student | null>(null)
  const [agreed, setAgreed] = useState(false)
  const [ready, setReady] = useState(false)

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
    setStudent(s)
    setReady(true)
  }, [router])

  function handleStart() {
    if (!agreed) return
    startAttempt(TOTAL_QUESTIONS)
    router.push('/exam/start')
  }

  if (!ready || !student) return null

  const rules = [
    {
      icon: ListChecks,
      title: '50 Questions, 1 Mark Each',
      text: 'The exam has 50 multiple-choice questions. Each correct answer earns 1 mark, for a total of 50.',
    },
    {
      icon: Clock,
      title: '50 Minutes Total',
      text: 'You get a total of 50 minutes. Each question has a 1-minute timer and auto-advances when it ends.',
    },
    {
      icon: Ban,
      title: 'No Going Back',
      text: 'Questions appear one at a time. Once you move to the next question you cannot return to a previous one.',
    },
    {
      icon: Maximize,
      title: 'Fullscreen Required',
      text: 'The exam runs in fullscreen. Exiting fullscreen, switching tabs, or leaving the window adds a warning.',
    },
    {
      icon: ShieldAlert,
      title: 'Three Warnings = Auto Submit',
      text: 'Copying, right-click, and tab-switching are blocked. After 3 violations your exam is submitted automatically.',
    },
  ]

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto w-full max-w-2xl">
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {getCategoryName(student.category)}
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-foreground text-balance md:text-3xl">
            Exam Instructions
          </h1>
          <p className="mt-2 text-sm text-muted-foreground text-pretty">
            Welcome, {student.fullName}. Please read the rules carefully before
            you begin. The timer starts the moment you click{' '}
            <strong className="text-foreground">Start Exam</strong>.
          </p>

          <ul className="mt-6 flex flex-col gap-3">
            {rules.map((rule) => (
              <li
                key={rule.title}
                className="flex gap-3 rounded-lg border border-border bg-background p-4"
              >
                <div className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <rule.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {rule.title}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground text-pretty">
                    {rule.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-background p-4">
            <span
              className={[
                'mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded border-2 transition',
                agreed
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-muted-foreground/40',
              ].join(' ')}
              aria-hidden="true"
            >
              {agreed && <Check className="h-3.5 w-3.5" />}
            </span>
            <input
              type="checkbox"
              className="sr-only"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span className="text-sm text-foreground">
              I agree to the exam rules and understand that violations may cause
              my exam to be submitted automatically.
            </span>
          </label>

          <button
            type="button"
            onClick={handleStart}
            disabled={!agreed}
            className="mt-6 w-full rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Start Exam
          </button>
        </div>
      </div>
    </main>
  )
}
