import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  HelpCircle,
  ListChecks,
  ShieldCheck,
  Sparkles,
  Timer,
  Zap,
} from "lucide-react";
import AnswerBox from "@/components/seo/AnswerBox";
import JsonLd from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL =
  "https://flowstate-deepwork.vercel.app/blog/study-timer-for-medical-students";
const PAGE_TITLE = "Best Study Timer for Medical Students: 50/10 vs Pomodoro";
const PAGE_DESCRIPTION =
  "Question banks and Anki don't fit a 25-minute Pomodoro. Compare 25/5, 50/10 and 90-minute blocks, plus a timer setup that blocks distractions.";

const ANSWER_TEXT =
  "Standard 25-minute Pomodoros often fail for medical students because question banks and Anki reviews require longer, uninterrupted focus. A 50/10 or 90-minute block is usually better. FlowState allows fully custom timer durations, so you can set a 50-minute block, block distracting sites, and track your study hours accurately.";

const SETUP_STEPS = [
  {
    name: "Set a custom 50/10 or 90-minute timer",
    text: "Open FlowState and choose a custom focus duration—50 minutes for Anki and lecture review, or 90 minutes for timed UWorld and NBME question blocks—with a structured 10- to 15-minute break.",
  },
  {
    name: "Configure an allowlist for Anki, UWorld, and study portals",
    text: "Turn on distraction blocking and add your medical study tools—such as AnkiWeb, UWorld, AMBOSS, or your school's lecture portal—to your allowlist so unrelated sites stay blocked without interrupting your block.",
  },
  {
    name: "Log 3 MITs (Most Important Tasks) for the day",
    text: "Before starting your first sprint, write down your 3 Most Important Tasks—for example: finish morning Anki due cards, complete one 40-question UWorld block, and review missed explanations—so every focus block maps to real exam progress.",
  },
];

const INTERVAL_COMPARISON = [
  {
    interval: "25 / 5 (Classic Pomodoro)",
    bestFor: "Quick administrative tasks, light reading, or beating initial procrastination",
    pros: "Low barrier to start; frequent resets reduce mental fatigue on low-energy days.",
    cons: "Interrupts mid-way through a 40-question UWorld block or a heavy Anki review queue, breaking clinical reasoning flow.",
  },
  {
    interval: "50 / 10 Block",
    bestFor: "Daily Anki reviews, pathology/physiology lectures, and targeted Q-bank review",
    pros: "Long enough to clear a substantial Anki deck or review 15–20 missed questions in depth while keeping breaks predictable.",
    cons: "Can feel slightly tight if you are simulating a full 60-minute timed exam block.",
  },
  {
    interval: "90-Minute Ultradian Block",
    bestFor: "Full timed question blocks, NBME practice sections, and deep synthesis",
    pros: "Matches exam-day stamina and gives you room for both a 40-question block and immediate high-yield review.",
    cons: "Demands higher baseline energy; without a proper 15–20 minute break afterward, retention drops.",
  },
];

const FAQS = [
  {
    question: "Can I set a 90-minute timer in FlowState?",
    answer:
      "Yes. FlowState supports custom timer durations, so you are not locked into 25-minute Pomodoros. You can set 50-minute, 60-minute, or 90-minute focus blocks to match your Anki reviews and question bank sessions.",
  },
  {
    question: "Does FlowState block medical study sites?",
    answer:
      "No, when you use allowlist mode or keep your study domains allowed. FlowState lets you allow essential medical resources like UWorld, AnkiWeb, AMBOSS, and university lecture portals while blocking distracting sites during focus blocks.",
  },
  {
    question: "Is FlowState free?",
    answer:
      "Yes. FlowState's custom study timer, daily task planning, and distraction-blocking extension are free to use.",
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "best study timer for medical students",
    "pomodoro for med school",
    "study timer for question banks",
    "pomodoro vs 50/10",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "FlowState",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function StudyTimerForMedicalStudentsPage() {
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    datePublished: "2026-12-11T00:00:00Z",
    dateModified: "2026-12-11T00:00:00Z",
    author: {
      "@type": "Organization",
      name: "FlowState",
      url: "https://flowstate-deepwork.vercel.app",
    },
    publisher: {
      "@type": "Organization",
      name: "FlowState",
      url: "https://flowstate-deepwork.vercel.app",
      logo: {
        "@type": "ImageObject",
        url: "https://flowstate-deepwork.vercel.app/icon.svg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": PAGE_URL,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://flowstate-deepwork.vercel.app",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: PAGE_TITLE,
        item: PAGE_URL,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <JsonLd data={blogPostingSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* Background Glow Mesh */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] opacity-60" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[140px] opacity-60" />
      </div>

      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-slate-100 hover:text-white transition group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-indigo-600 p-[1px]">
              <div className="w-full h-full bg-zinc-950 rounded-[7px] flex items-center justify-center">
                <Zap className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight">FlowState</span>
              <span className="text-[10px] text-slate-400">Deep Work OS</span>
            </div>
          </Link>

          <Link
            href="/?launch=1"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900/80 border border-white/[0.06] hover:border-emerald-500/30 transition shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Launch Study Timer</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <article className="space-y-10">
          {/* Visible Breadcrumb matching BreadcrumbList schema */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-slate-200 truncate">{PAGE_TITLE}</span>
          </nav>

          {/* Article Header & AnswerBox */}
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <BookOpen className="w-3.5 h-3.5" />
                Med School Study Guide
              </span>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                6 min read
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">Updated December 2026</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
              {PAGE_TITLE}
            </h1>

            <AnswerBox>{ANSWER_TEXT}</AnswerBox>
          </header>

          {/* Section 1: Why standard Pomodoro breaks down for med students */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Why standard Pomodoro breaks down for med students
            </h2>
            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 space-y-4 text-slate-300 leading-relaxed">
              <p>
                A classic 25-minute Pomodoro was built for generic desk tasks, not medical school
                workloads. When you sit down for 400 due Anki cards or a timed 40-question UWorld
                block, 25 minutes ends right as your clinical reasoning warms up.
              </p>
              <p>
                Stopping every 25 minutes forces unnecessary context switches mid-vignette and
                stretches a single question-bank review into fragmented half-hours. If you want a
                dedicated{" "}
                <Link
                  href="/study-timer"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
                >
                  study timer
                </Link>{" "}
                that matches USMLE/COMLEX block pacing—rather than gamified 25-minute locks like
                traditional tree timers (see{" "}
                <Link
                  href="/vs/forest"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
                >
                  FlowState vs Forest
                </Link>
                )—longer, uninterrupted intervals are far more effective.
              </p>
            </div>
          </section>

          {/* Section 2: Comparing study intervals (25/5 vs 50/10 vs 90 minutes) */}
          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Comparing study intervals (25/5 vs 50/10 vs 90 minutes)
            </h2>

            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-slate-900/40">
              <table className="w-full text-left border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-zinc-900/70 text-slate-200">
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Interval</th>
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Best For</th>
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Pros</th>
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Cons</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-slate-300">
                  {INTERVAL_COMPARISON.map((row) => (
                    <tr key={row.interval} className="align-top hover:bg-white/[0.02] transition">
                      <td className="py-4 px-4 sm:px-5 font-semibold text-white whitespace-nowrap">
                        {row.interval}
                      </td>
                      <td className="py-4 px-4 sm:px-5 text-emerald-300/90">{row.bestFor}</td>
                      <td className="py-4 px-4 sm:px-5">{row.pros}</td>
                      <td className="py-4 px-4 sm:px-5 text-slate-400">{row.cons}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: Setting it up in FlowState */}
          <section className="space-y-5">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Setting it up in FlowState
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Configure your med-school deep work workflow in three steps—custom block timing,
                study allowlists, and 3 daily MITs (Most Important Tasks).
              </p>
            </div>

            <ol className="space-y-4">
              {SETUP_STEPS.map((step, index) => {
                const icons = [Timer, ShieldCheck, ListChecks];
                const StepIcon = icons[index] ?? Timer;
                return (
                  <li
                    key={step.name}
                    className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 flex gap-4 items-start"
                  >
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold text-sm flex items-center justify-center shrink-0">
                      <StepIcon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-semibold text-white">
                        {index + 1}. {step.name}
                      </h3>
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Primary CTA */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500/10 via-zinc-900/80 to-indigo-500/10 border border-emerald-500/20 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Built for deep study blocks
                </div>
                <p className="text-lg font-semibold text-white">
                  Start a 50/10 or 90-minute med school focus block
                </p>
                <p className="text-sm text-slate-400">
                  Keep Anki and UWorld open while blocking distractions automatically.
                </p>
              </div>
              <Link
                href="/?launch=1"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition shrink-0"
              >
                <span>Launch Custom Timer</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Section 4: FAQ */}
          <section className="space-y-5">
            <div className="flex items-center gap-2.5">
              <HelpCircle className="w-6 h-6 text-emerald-400" />
              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                FAQ
              </h2>
            </div>

            <div className="grid gap-4">
              {FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-2"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {faq.question}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles articles={GEO_RELATED_ARTICLES} />
        </article>
      </main>

      <Footer />
    </div>
  );
}
