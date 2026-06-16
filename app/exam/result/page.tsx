'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Award, CheckCircle2, MinusCircle, XCircle } from 'lucide-react'
import {
  getCategoryName,
  getQuestionsByCategory,
  type ExamOption,
  type ExamQuestion,
} from '@/lib/demo/exam-questions'
import {
  getAnswers,
  getStudent,
  isSubmitted,
  type Answer,
  type Student,
} from '@/lib/demo/exam-storage'

const PASS_MARK = 25
const TOTAL_MARKS = 50

type Status = 'correct' | 'wrong' | 'unanswered'

export default function ResultPage() {
  const router = useRouter()

  const [ready, setReady] = useState(false)
  const [student, setStudent] = useState<Student | null>(null)
  const [questions, setQuestions] = useState<ExamQuestion[]>([])
  const [answers, setAnswers] = useState<Record<string, Answer>>({})

  useEffect(() => {
    const s = getStudent()

    if (!s || !s.category) {
      router.replace('/exam/register')
      return
    }

    if (!isSubmitted()) {
      router.replace('/exam/instructions')
      return
    }

    setStudent(s)
    setQuestions(getQuestionsByCategory(s.category))
    setAnswers(getAnswers())
    setReady(true)
  }, [router])

  const stats = useMemo(() => {
    let correct = 0
    let wrong = 0
    let unanswered = 0

    const rows = questions.map((qn) => {
      const studentAnswer = answers[qn.id]?.selectedOption ?? null
      let status: Status

      if (!studentAnswer) {
        unanswered++
        status = 'unanswered'
      } else if (studentAnswer === qn.correctOption) {
        correct++
        status = 'correct'
      } else {
        wrong++
        status = 'wrong'
      }

      return {
        qn,
        studentAnswer,
        status,
      }
    })

    const score = correct
    const percentage = TOTAL_MARKS ? Math.round((score / TOTAL_MARKS) * 100) : 0

    return {
      correct,
      wrong,
      unanswered,
      score,
      percentage,
      rows,
    }
  }, [questions, answers])

  if (!ready || !student) return null

  const passed = stats.score >= PASS_MARK

  const detailRows = [
    { label: 'Name', value: student.fullName },
    { label: 'Email', value: student.email },
    { label: 'Category', value: getCategoryName(student.category) },
  ]

  const summaryCards = [
    {
      label: 'Correct',
      value: stats.correct,
      icon: CheckCircle2,
      tone: 'text-primary',
    },
    {
      label: 'Wrong',
      value: stats.wrong,
      icon: XCircle,
      tone: 'text-destructive',
    },
    {
      label: 'Unanswered',
      value: stats.unanswered,
      icon: MinusCircle,
      tone: 'text-muted-foreground',
    },
  ]

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto w-full max-w-3xl">
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <div className="flex flex-col items-center gap-3 bg-primary p-8 text-center text-primary-foreground">
            <Award className="h-10 w-10" aria-hidden="true" />

            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              Exam Completed
            </h1>

            <p className="text-4xl font-extrabold tabular-nums">
              {stats.score}
              <span className="text-xl font-semibold opacity-80">
                {' '}
                / {TOTAL_MARKS}
              </span>
            </p>

            <span
              className={[
                'inline-flex items-center rounded-full px-4 py-1.5 text-sm font-bold',
                passed
                  ? 'bg-success text-success-foreground'
                  : 'bg-destructive text-primary-foreground',
              ].join(' ')}
            >
              {passed ? 'PASS' : 'FAIL'} · {stats.percentage}%
            </span>
          </div>

          <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-3">
            {detailRows.map((row) => (
              <div key={row.label} className="bg-card p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {row.label}
                </p>

                <p className="mt-1 break-words text-sm font-semibold text-foreground">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {summaryCards.map((card) => (
            <div
              key={card.label}
              className="flex flex-col items-center gap-1 rounded-xl border border-border bg-card p-4 text-center shadow-sm"
            >
              <card.icon className={`h-5 w-5 ${card.tone}`} aria-hidden="true" />

              <p className="text-2xl font-bold tabular-nums text-foreground">
                {card.value}
              </p>

              <p className="text-xs text-muted-foreground">{card.label}</p>
            </div>
          ))}
        </div>

        <section className="mt-6">
          <h2 className="mb-3 text-lg font-semibold text-foreground">
            Answer Review
          </h2>

          <div className="flex flex-col gap-3">
            {stats.rows.map(({ qn, studentAnswer, status }, idx) => (
              <ReviewRow
                key={qn.id}
                index={idx + 1}
                question={qn}
                studentAnswer={studentAnswer}
                status={status}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

function ReviewRow({
  index,
  question,
  studentAnswer,
  status,
}: {
  index: number
  question: ExamQuestion
  studentAnswer: ExamOption | null
  status: Status
}) {
  const config = {
    correct: {
      icon: CheckCircle2,
      label: 'Correct',
      cls: 'text-primary',
      border: 'border-l-primary',
    },
    wrong: {
      icon: XCircle,
      label: 'Wrong',
      cls: 'text-destructive',
      border: 'border-l-destructive',
    },
    unanswered: {
      icon: MinusCircle,
      label: 'Unanswered',
      cls: 'text-muted-foreground',
      border: 'border-l-muted-foreground',
    },
  }[status]

  const Icon = config.icon

  return (
    <article
      className={`rounded-lg border border-border border-l-4 bg-card p-4 shadow-sm ${config.border}`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-pretty text-sm font-semibold text-foreground">
          <span className="text-muted-foreground">Q{index}.</span>{' '}
          {question.question}
        </p>

        <span
          className={`flex flex-none items-center gap-1 text-xs font-semibold ${config.cls}`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {config.label}
        </span>
      </div>

      <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
        <div className="rounded-md bg-background p-2.5">
          <dt className="text-xs text-muted-foreground">Correct answer</dt>
          <dd className="font-medium text-foreground">
            {question.correctOption}. {question.options[question.correctOption]}
          </dd>
        </div>

        <div className="rounded-md bg-background p-2.5">
          <dt className="text-xs text-muted-foreground">Your answer</dt>

          <dd
            className={[
              'font-medium',
              status === 'correct'
                ? 'text-foreground'
                : status === 'wrong'
                  ? 'text-destructive'
                  : 'text-muted-foreground',
            ].join(' ')}
          >
            {studentAnswer
              ? `${studentAnswer}. ${question.options[studentAnswer]}`
              : 'Not answered'}
          </dd>
        </div>
      </dl>
    </article>
  )
}