import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  Clock,
  Lock,
  Sparkles,
  Zap,
} from "lucide-react";
import AnswerBox from "@/components/seo/AnswerBox";
import ComparisonTable, { type ComparisonRow } from "@/components/seo/ComparisonTable";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import StepList, { type StepItem } from "@/components/seo/StepList";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL = "https://flowstate-deepwork.vercel.app/blog/timer-for-study";
const PAGE_TITLE = "Timer for Study: The Best Free Study Timer in 2026";
const PAGE_DESCRIPTION =
  "Looking for a timer for study? Compare passive timers vs. active blockers. FlowState combines a Pomodoro timer with an AI coach and hard website blocker.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "timer for study",
    "timer for studying",
    "study timer online",
    "best timer for studying",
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

const COMPARISON_COLUMNS = ["Passive Study Timers", "FlowState (Active Blocker)"];

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: "Website Blocking",
    values: [
      "None — you can still open YouTube Shorts, Instagram, or Reddit anytime.",
      "Hard allowlist blocker locks distracting sites during active sessions.",
    ],
  },
  {
    label: "Accountability",
    values: [
      "Zero — the clock keeps counting even if you get sidetracked.",
      "Built-in AI accountability coach reviews your tasks and session progress.",
    ],
  },
  {
    label: "Session Planning",
    values: [
      "Basic countdown only.",
      "Daily Blueprint with Most Important Task (MIT) tracking.",
    ],
  },
  {
    label: "Study Audio",
    values: [
      "Usually requires a separate YouTube or Spotify tab.",
      "Built-in Rain, Lo-Fi, and Alpha waves soundscapes.",
    ],
  },
  {
    label: "Analytics & Streaks",
    values: [
      "Minimal or locked behind a paid plan.",
      "100% free consistency heatmap and daily focus streaks.",
    ],
  },
];

const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    name: "Set Your Study Blueprint",
    text: "Write down your Most Important Tasks (MITs) for the session and pick the exact study websites or lecture links allowed during your sprint.",
  },
  {
    name: "Start Your Study Timer",
    text: "Choose a Pomodoro interval (25/5), a 50/10 exam block, or a custom duration up to 2 hours, turn on optional ambient soundscapes, and start the clock. Distracting sites are automatically blocked.",
  },
  {
    name: "Review With Your AI Coach",
    text: "When the timer finishes, log your completed work. FlowState updates your consistency streak and your AI accountability coach gives direct feedback to help you plan your next block.",
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. FlowState is 100% free to use. You get the online study timer, custom Pomodoro intervals, ambient soundscapes, MIT task blueprint, AI accountability coach, consistency heatmap, and the allowlist website blocker without paying for a subscription.",
  },
  {
    question: "Can I use it for 2 hours?",
    answer:
      "Yes. While 25/5 and 50/10 Pomodoro presets are built in, FlowState supports custom study timer durations so you can run a full 2-hour (120-minute) deep work or practice exam block whenever you need uninterrupted time.",
  },
  {
    question: "Does it block YouTube?",
    answer:
      "Yes. With FlowState's browser extension and allowlist mode, you can block YouTube completely during a study session—or use path-level blocking to block youtube.com/shorts/* and homepage feeds while keeping specific youtube.com/watch?v=... lecture videos open.",
  },
];

export default function TimerForStudyPage() {
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    datePublished: "2026-12-13T00:00:00Z",
    dateModified: "2026-12-13T00:00:00Z",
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

  return (
    <div className="min-h-screen bg-zinc-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* BlogPosting Schema */}
      <JsonLd data={blogPostingSchema} />

      {/* Atmospheric Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] opacity-60" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[140px] opacity-60" />
      </div>

      {/* Header */}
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
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900/80 border border-white/[0.06] hover:border-emerald-500/30 transition shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to App</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <article className="space-y-12">
          {/* Hero & AnswerBox */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <BookOpen className="w-3.5 h-3.5" />
                Study Timer Guide
              </span>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                4 min read
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
              {PAGE_TITLE}
            </h1>

            <AnswerBox>
              The best timer for study is one that actively blocks distractions. FlowState combines a Pomodoro timer with a hard website blocker and AI accountability coach, so you can&apos;t cheat your focus sessions.
            </AnswerBox>
          </div>

          {/* H2: What makes a good study timer? */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                What makes a good study timer?
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              Almost any phone or browser tab can count down 25 minutes. What separates a genuinely effective timer for studying from a basic stopwatch comes down to three pillars:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Active Blocking
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  A study timer should protect your attention. When the clock is running, distracting feeds like YouTube Shorts, Instagram, and Reddit should be locked out automatically.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Accountability
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Tying each timer block to a specific Most Important Task (MIT) and getting AI coach feedback prevents you from drifting into low-value busywork.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Consistency Analytics
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Seeing your completed focus hours on a daily heatmap and streak counter makes it easier to show up every day before exams.
                </p>
              </div>
            </div>
          </section>

          {/* H2: Passive vs active study timers */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Passive vs active study timers
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              Most online study timers are passive: they display numbers on a screen and leave you to fight off distraction tabs on your own. Here is how an active blocker like FlowState compares.
            </p>

            <ComparisonTable
              columns={COMPARISON_COLUMNS}
              rows={COMPARISON_ROWS}
              highlightColumnIndex={1}
              caption="Comparison between passive study timers and FlowState active blocker"
            />
          </section>

          {/* H2: How FlowState works as a study timer */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                How FlowState works as a study timer
              </h2>
            </div>

            <StepList steps={HOW_IT_WORKS_STEPS} />
          </section>

          {/* H2: FAQ */}
          <FaqSection items={FAQ_ITEMS} heading="FAQ" />

          {/* CTA Section */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-8 sm:p-10">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Free Study Timer + Blocker + AI Coach</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Start Studying Without Distractions
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Upgrade from a passive countdown clock to a study timer that blocks distracting sites, plays focus audio, and keeps you accountable.
              </p>

              <div className="pt-2">
                <Link
                  href="/?launch=1"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>Start Your Study Session</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES}
            heading="Related Reading"
            subheading="More guides on study timers, Pomodoro workflows, and blocking distractions."
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
