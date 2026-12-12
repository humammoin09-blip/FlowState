import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  List,
  ShieldCheck,
  Zap,
} from "lucide-react";
import AnswerBox from "@/components/seo/AnswerBox";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import StepList, { type StepItem } from "@/components/seo/StepList";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL =
  "https://flowstate-deepwork.vercel.app/blog/how-to-use-an-ai-accountability-coach";
const PAGE_TITLE = "How to Use an AI Accountability Coach to Stop Procrastinating";
const PAGE_DESCRIPTION =
  "An AI accountability coach only works if you use it daily. Here's a simple check-in routine, what to ask it, and when a human partner is better.";
const PAGE_H1 = "How to Use an AI Accountability Coach to Stop Procrastinating";
const SCREENSHOT_URL =
  "https://flowstate-deepwork.vercel.app/screenshots/dashboard.png";

const TOC_ITEMS = [
  {
    id: "what-ai-coach-can-and-cant-do",
    label: "What can an AI accountability coach do—and what can't it do?",
  },
  {
    id: "five-minute-daily-routine",
    label: "How do you run a 5-minute daily AI accountability routine?",
  },
  {
    id: "choosing-a-tone",
    label: "Which AI coach tone should you choose: Reality Check, Tactical, or Stoic?",
  },
  {
    id: "ai-coach-vs-human",
    label: "How does an AI coach compare to a study buddy or live co-working?",
  },
  {
    id: "faq",
    label: "Frequently asked questions",
  },
];

const ROUTINE_STEPS: StepItem[] = [
  {
    name: "Morning: pick up to 3 Most Important Tasks (MITs)",
    text: "Before opening email or feeds, write down up to three Most Important Tasks (MITs) for the day and set your Focus Blueprint allowlist. Keep the list small enough that finishing it is realistic, and review how MIT prioritization works in our ADHD planner and MIT guide.",
  },
  {
    name: "Midday: run an honest check-in",
    text: "Halfway through your study block, trigger a coach check-in against your actual completed focus minutes and MIT status. Tell the coach where you stalled—for example, if you drifted onto short-form video or avoided starting—and ask for one concrete next 25-minute sprint.",
  },
  {
    name: "Evening: review your focus data and reset",
    text: "At the end of the day, review your logged focus hours, completed MITs, and consistency heatmap (including the immutable ledger of missed days). Note one friction fix for tomorrow, then close your study tabs.",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "Is an AI accountability coach as effective as a human partner?",
    answer:
      "Direct, long-term empirical evidence comparing AI accountability coaches against human partners is still limited. An AI coach excels at 24/7 availability and zero scheduling friction, while a human study buddy or live co-working session provides real social presence and interpersonal stakes.",
  },
  {
    question: "What should I ask an AI accountability coach when I am procrastinating?",
    answer:
      "Be specific about the task you are avoiding and the time you have left. Example: 'I have 50 minutes before class and keep putting off my lab outline—give me a 25-minute starting step and call out my excuses.'",
  },
  {
    question: "How long does the daily check-in routine take?",
    answer:
      "About five minutes total: two minutes in the morning to pick up to three Most Important Tasks (MITs), one minute at midday to compare progress against your target, and two minutes in the evening to review your consistency heatmap and reset.",
  },
  {
    question: "Which tone in FlowState is best for students: Reality Check, Tactical, or Stoic?",
    answer:
      "Choose Reality Check when you are rationalizing distractions, Tactical when you feel overwhelmed and need step-by-step execution, and Stoic when a missed target or broken streak makes you want to quit.",
  },
  {
    question: "Can an AI accountability coach block distracting websites by itself?",
    answer:
      "No. Feedback alone does not stop impulsive tab-switching, which is why FlowState pairs its Google Gemini coach with an allowlist browser extension for Chrome and Edge (Brave is listed on the landing page; TODO-VERIFY) and a 5-second hold Panic Button.",
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "how to use an ai accountability coach",
    "ai accountability coach for procrastination",
    "ai accountability coach for students",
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
    images: [
      {
        url: SCREENSHOT_URL,
        alt: "FlowState dashboard showing Today's Focus, Active Streak, Task Completion, Focus Blueprint allowlist, and the AI Discipline Coach & Reality Check directive card",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [SCREENSHOT_URL],
  },
};

export default function HowToUseAnAiAccountabilityCoachPage() {
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    datePublished: "2026-12-13T00:00:00Z",
    dateModified: "2026-12-13T00:00:00Z",
    image: SCREENSHOT_URL,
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
        name: "Blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: PAGE_TITLE,
        item: PAGE_URL,
      },
    ],
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "5-minute daily routine for using an AI accountability coach",
    description:
      "A three-step daily check-in routine—morning MITs, midday check-in, and evening reset—to stop procrastinating with an AI accountability coach.",
    step: ROUTINE_STEPS.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FlowState",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Web, Chrome, Edge",
    url: "https://flowstate-deepwork.vercel.app",
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <JsonLd data={blogPostingSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={howToSchema} />
      <JsonLd data={softwareSchema} />

      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-zinc-950/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-slate-100 hover:text-white transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-emerald-500/40 flex items-center justify-center">
              <Zap className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight">FlowState</span>
              <span className="text-[10px] text-zinc-400">Deep Work OS</span>
            </div>
          </Link>

          <Link
            href="/?launch=1"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-200 hover:text-white bg-zinc-900 border border-white/10 hover:border-emerald-500/40 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Launch Focus Session</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <article className="space-y-10">
          {/* Visible Breadcrumb matching BreadcrumbList schema */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-zinc-400"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
            <span>Blog</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
            <span className="text-zinc-200 truncate">{PAGE_TITLE}</span>
          </nav>

          {/* Article Header & Short Answer */}
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <BookOpen className="w-3.5 h-3.5" />
                Accountability Guide
              </span>
              <span className="text-zinc-600">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-400">
                <Clock className="w-3.5 h-3.5" />
                6 min read
              </span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400">Last updated: December 2026</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
              {PAGE_H1}
            </h1>

            <AnswerBox label="Short answer">
              <strong>
                An AI accountability coach only beats procrastination when you pair short daily
                check-ins with real task limits and site blocking. Use a 5-minute morning, midday,
                and evening loop inside FlowState, a Deep Work OS with a Pomodoro timer, AI
                accountability coach, and allowlist website blocker, and switch to a human partner
                when you need live social stakes.
              </strong>
            </AnswerBox>
          </header>

          {/* Table of Contents */}
          <nav
            aria-label="Table of contents"
            className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <List className="w-4 h-4" />
              <span>On this page</span>
            </div>
            <ol className="space-y-2 text-sm text-zinc-300 list-decimal list-inside">
              {TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="hover:text-emerald-400 transition-colors underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* H2 Section 1: What an AI coach can and can't do */}
          <section id="what-ai-coach-can-and-cant-do" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              What can an AI accountability coach do—and what can&apos;t it do?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              An AI accountability coach can review your actual focus hours and task list on
              demand, call out avoidance patterns, and help you pick a concrete next sprint. What
              it cannot do is create genuine human social obligation or replace a real study
              partner when you only work because someone else is watching.
            </p>
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
              <p>
                If you have not explored how FlowState&apos;s Google Gemini coach connects to your
                telemetry yet, read our overview of the{" "}
                <Link
                  href="/ai-accountability-partner"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  FlowState AI accountability partner
                </Link>
                .
              </p>
              <p>
                <strong className="font-semibold text-white">
                  When FlowState isn&apos;t the right fit:
                </strong>{" "}
                If you only feel accountable when a real person is sitting across from you on a
                webcam, or if you ignore written feedback completely unless you risk letting a
                classmate down, a live human co-working session or in-person study group will work
                better than an AI check-in.
              </p>
            </div>
          </section>

          {/* H2 Section 2: 5-minute daily routine */}
          <section id="five-minute-daily-routine" className="space-y-5 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              How do you run a 5-minute daily AI accountability routine?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              Keep the routine to five minutes across three checkpoints—morning planning, midday
              course-correction, and evening review—so checking in never becomes another form of
              procrastination.
            </p>

            <StepList steps={ROUTINE_STEPS} />

            {/* Explicitly labeled example check-in (no invented user quotes) */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2 text-sm sm:text-base">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Example midday check-in
              </div>
              <p className="text-zinc-200 leading-relaxed">
                <strong>Example input:</strong> &ldquo;I finished 1 of 3 MITs, opened YouTube for a
                lecture, and stalled for 20 minutes. I have 50 minutes before my next class.&rdquo;
              </p>
              <p className="text-zinc-300 leading-relaxed">
                <strong>Example coach directive:</strong> &ldquo;Lock in one 25-minute focus sprint
                on MIT #2 right now with Allowlist mode enabled so Shorts stay blocked, and leave
                the third task for after class.&rdquo;
              </p>
            </div>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              For more on limiting your daily list to three high-impact items, see the{" "}
              <Link
                href="/adhd-planner"
                className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
              >
                MIT tasks and Focus Blueprint explanation
              </Link>
              . If short-form video is what derails your midday check-in, pair this routine with
              our guide to{" "}
              <Link
                href="/blog/block-youtube-shorts-without-blocking-lectures"
                className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
              >
                blocking YouTube Shorts without blocking lecture videos
              </Link>
              .
            </p>

            {/* Real screenshot of the coach's directive card */}
            <figure className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4 space-y-3">
              <div className="overflow-hidden rounded-xl border border-white/10">
                <Image
                  src="/screenshots/dashboard.png"
                  alt="FlowState dashboard showing the AI Discipline Coach & Reality Check directive card with Reality Check, Tactical, and Stoic tone toggles alongside Focus vs Target, Active Streak, and Task Completion metrics"
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
              <figcaption className="text-xs text-zinc-400">
                FlowState&apos;s AI Discipline Coach &amp; Reality Check card evaluates your focus
                hours, streak, and MIT completion with switchable Reality Check, Tactical, and
                Stoic tones.
              </figcaption>
            </figure>
          </section>

          {/* H2 Section 3: Choosing a tone */}
          <section id="choosing-a-tone" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Which AI coach tone should you choose: Reality Check, Tactical, or Stoic?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              Match the tone to the exact reason you are stuck: direct confrontation for excuses,
              step-by-step structure for overwhelm, and calm detachment after a missed day.
            </p>

            <div className="grid gap-4 pt-2">
              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">Reality Check</h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Best when you are negotiating with yourself—saying you will &ldquo;start at the
                  top of the hour&rdquo; or &ldquo;only watch one video.&rdquo; Reality Check
                  compares your excuses directly against your logged focus hours and MIT completion.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">Tactical</h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Best when task paralysis hits and a project feels too large to start. Tactical
                  breaks your next MIT into an immediate 25m or 50m block you can pair with our{" "}
                  <Link
                    href="/adhd-focus-timer"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    ADHD focus timer
                  </Link>{" "}
                  and ambient soundscapes (Rain, Lo-Fi, Alpha waves, or Silent).
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">Stoic</h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Best after a missed target or a red square on your consistency heatmap. Stoic
                  keeps one off-day from turning into a week-long spiral by focusing on the next
                  controllable action.
                </p>
              </div>
            </div>
          </section>

          {/* H2 Section 4: AI coach vs study buddy vs live co-working */}
          <section id="ai-coach-vs-human" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              How does an AI coach compare to a study buddy or live co-working sessions?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              An AI coach is available instantly at any hour with zero scheduling, a study buddy
              adds personal rapport, and live co-working platforms add real-time peer presence.
            </p>
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
              {/* TODO-VERIFY: Confirm Focusmate's current session lengths and pricing tiers on focusmate.com. */}
              <p>
                If you want to weigh an always-on AI coach and allowlist blocker against scheduled
                webcam co-working sessions, see our{" "}
                <Link
                  href="/vs/focusmate"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  FlowState vs Focusmate comparison
                </Link>
                . Many students combine both: using FlowState for solo daily sprints and allowlist
                blocking, and booking live co-working only for their hardest exam blocks.
              </p>
            </div>

            {/* Primary CTA */}
            <div className="rounded-2xl border border-emerald-500/30 bg-zinc-900/60 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Start your 5-minute routine</span>
                </div>
                <p className="text-lg font-semibold text-white">
                  Pick up to 3 MITs and run your first check-in in FlowState
                </p>
                <p className="text-sm text-zinc-400">
                  Pair Reality Check, Tactical, or Stoic coaching with 25m/50m focus sprints.
                </p>
              </div>
              <Link
                href="/?launch=1"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition-colors shrink-0"
              >
                <span>Launch Focus Session</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* H2 Section 5: FAQ */}
          <FaqSection
            items={FAQS}
            heading="Frequently asked questions about using an AI accountability coach"
          />

          {/* Related Articles */}
          <RelatedArticles articles={GEO_RELATED_ARTICLES} />
        </article>
      </main>

      <Footer />
    </div>
  );
}
