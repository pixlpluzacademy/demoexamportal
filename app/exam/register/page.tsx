'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { GraduationCap, Check } from 'lucide-react'
import {
  examCategories,
  type ExamCategory,
  getQuestionsByCategory,
} from '@/lib/demo/exam-questions'
import { resetExam, saveStudent } from '@/lib/demo/exam-storage'

type FormState = {
  fullName: string
  email: string
  phone: string
  highestDegree: string
  passoutYear: string
  heardAboutUs: string
}

const EMPTY: FormState = {
  fullName: '',
  email: '',
  phone: '',
  highestDegree: '',
  passoutYear: '',
  heardAboutUs: '',
}

const heardAboutUsOptions = [
  'Google Search',
  'Instagram',
  'Facebook',
  'LinkedIn',
  'YouTube',
  'Friend / Referral',
  'WhatsApp',
  'College / Institute',
  'Poster / Banner',
  'Walk-in',
  'Other',
]

export default function RegisterPage() {
  const router = useRouter()

  const [form, setForm] = useState<FormState>(EMPTY)
  const [category, setCategory] = useState<ExamCategory | null>(null)
  const [errors, setErrors] = useState<string[]>([])

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function validate(): string[] {
    const issues: string[] = []

    if (!form.fullName.trim()) {
      issues.push('Full name is required.')
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      issues.push('A valid email is required.')
    }

    if (!/^[0-9+\-\s]{7,15}$/.test(form.phone.trim())) {
      issues.push('A valid phone number is required.')
    }

    if (!form.highestDegree.trim()) {
      issues.push('Highest degree is required.')
    }

    if (!form.passoutYear.trim()) {
      issues.push('Passout year is required.')
    }

    if (form.passoutYear.trim() && !/^\d{4}$/.test(form.passoutYear.trim())) {
      issues.push('Passout year should be a valid 4-digit year.')
    }

    if (!form.heardAboutUs.trim()) {
      issues.push('Please select how you heard about us.')
    }

    if (!category) {
      issues.push('Please select one course / category.')
    }

    return issues
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const issues = validate()
    setErrors(issues)

    if (issues.length > 0 || !category) return

    resetExam()

    saveStudent({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      highestDegree: form.highestDegree.trim(),
      passoutYear: form.passoutYear.trim(),
      heardAboutUs: form.heardAboutUs.trim(),
      category,
    })

    router.push('/exam/instructions')
  }

  const inputClass =
    'w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30'

  const selectClass =
    'w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30'

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-8 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="h-6 w-6" aria-hidden="true" />
          </div>

          <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Student Registration
          </h1>

          <p className="mt-2 max-w-md text-pretty text-sm text-muted-foreground">
            Enter your details and choose a course to begin the timed examination.
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
            <h2 className="mb-4 text-base font-semibold text-foreground">
              Your Details
            </h2>

            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="fullName" className="text-sm font-medium text-foreground">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => update('fullName', e.target.value)}
                  className={inputClass}
                  placeholder="Enter full name"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className={inputClass}
                  placeholder="Enter email address"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-sm font-medium text-foreground">
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className={inputClass}
                  placeholder="Enter phone number"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="highestDegree"
                  className="text-sm font-medium text-foreground"
                >
                  Highest Degree
                </label>
                <input
                  id="highestDegree"
                  type="text"
                  value={form.highestDegree}
                  onChange={(e) => update('highestDegree', e.target.value)}
                  className={inputClass}
                  placeholder="Example: BCA, BTech, Plus Two, Diploma"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="passoutYear" className="text-sm font-medium text-foreground">
                  Passout Year
                </label>
                <input
                  id="passoutYear"
                  type="text"
                  inputMode="numeric"
                  value={form.passoutYear}
                  onChange={(e) => update('passoutYear', e.target.value)}
                  className={inputClass}
                  placeholder="Example: 2024"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="heardAboutUs" className="text-sm font-medium text-foreground">
                  How did you hear about us?
                </label>
                <select
                  id="heardAboutUs"
                  value={form.heardAboutUs}
                  onChange={(e) => update('heardAboutUs', e.target.value)}
                  className={selectClass}
                >
                  <option value="">Select an option</option>
                  {heardAboutUsOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="mt-6 rounded-xl border border-border bg-card p-6 shadow-sm">
            <h2 className="mb-1 text-base font-semibold text-foreground">
              Select Course / Category
            </h2>

            <p className="mb-4 text-sm text-muted-foreground">
              Choose one. Your exam will contain 50 questions from this category.
            </p>

            <div
              role="radiogroup"
              aria-label="Course category"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {examCategories.map((c) => {
                const selected = category === c.id
                const count = getQuestionsByCategory(c.id).length

                return (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setCategory(c.id)}
                    className={[
                      'flex flex-col items-start gap-1 rounded-lg border-2 p-4 text-left transition',
                      selected
                        ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                        : 'border-border bg-card hover:border-primary/40',
                    ].join(' ')}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-semibold text-foreground">
                        {c.name}
                      </span>

                      <span
                        className={[
                          'flex h-5 w-5 items-center justify-center rounded-full border-2 transition',
                          selected
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-muted-foreground/40',
                        ].join(' ')}
                        aria-hidden="true"
                      >
                        {selected && <Check className="h-3 w-3" />}
                      </span>
                    </div>

                    <span className="text-pretty text-xs text-muted-foreground">
                      {c.description}
                    </span>

                    <span className="mt-1 text-xs font-medium text-primary">
                      {count} questions
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          {errors.length > 0 && (
            <div
              role="alert"
              className="mt-6 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
            >
              <ul className="list-inside list-disc space-y-1">
                {errors.map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="submit"
            className="mt-6 w-full rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            Continue to Instructions
          </button>
        </form>
      </div>
    </main>
  )
}