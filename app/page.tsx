import Link from 'next/link'
import {
  GraduationCap,
  Clock,
  ShieldCheck,
  ListChecks,
  ArrowRight,
} from 'lucide-react'
import { examCategories } from '@/lib/demo/exam-questions'

const highlights = [
  {
    icon: ListChecks,
    title: '50 Questions',
    text: 'One mark each, four answer choices, total of 50 marks.',
  },
  {
    icon: Clock,
    title: '50-Minute Timer',
    text: 'A one-minute timer per question with auto-advance.',
  },
  {
    icon: ShieldCheck,
    title: 'Proctoring Demo',
    text: 'Fullscreen, tab-switch detection, and copy protection.',
  },
]

export default function Page() {
  return (
    <main className="min-h-screen px-4 py-12">
      <div className="mx-auto w-full max-w-3xl">
        <section className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <GraduationCap className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            Online Examination Portal
          </h1>
          <p className="mt-3 max-w-xl text-base text-muted-foreground text-pretty">
            A timed, proctored exam demo. Register, choose a course, read the
            rules, and take a 50-question test with instant results and a full
            answer review.
          </p>
          <Link
            href="/exam/register"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Start Registration
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-3 text-sm font-semibold text-foreground">
                {item.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground text-pretty">
                {item.text}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-8 rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-foreground">
            Available Courses
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {examCategories.map((c) => (
              <div
                key={c.id}
                className="rounded-lg border border-border bg-background p-4"
              >
                <p className="text-sm font-semibold text-foreground">{c.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground text-pretty">
                  {c.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-center text-xs text-muted-foreground text-pretty">
          Demo only. Data is stored in your browser via localStorage. Browser
          protections reduce cheating but cannot fully prevent it on personal
          devices.
        </p>
      </div>
    </main>
  )
}
