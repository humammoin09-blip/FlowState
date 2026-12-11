import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Flame,
  HelpCircle,
  Sparkles,
  Target,
  XCircle,
  Zap,
} from "lucide-react";
import AnswerBox from "@/components/seo/AnswerBox";
import JsonLd from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL =
  "https://flowstate-deepwork.vercel.app/blog/ai-accountability-partner-for-students";
const PAGE_TITLE = "AI Accountability Partner for Students: Does It Work?";
const PAGE_DESCRIPTION =
  "Studying alone and slipping? See how an AI accountability coach compares with a study buddy, what it checks, and when a human is better.";

const ANSWER_TEXT =
  "Yes, an AI accountability partner is highly effective for students who study alone. Unlike a human study buddy who might be busy, an AI coach is available 24/7. FlowState's Gemini-powered AI Coach analyzes your focus data and provides real-time, brutal reality checks to keep you consistent.";

const COMPARISON_ROWS = [
  {
    option: "Study Buddy",
    pros: "Human connection, shared syllabus context, and emotional support during exam weeks.",
    cons: "Scheduling issues—when your partner cancels, sleeps in, or gets distracted, your own routine slips.",
    bestWhen: "You want mutual check-ins with a classmate on the same exam schedule.",
  },
  {
    option: "Co-working (Focusmate)",
    pros: "Live webcam presence creates instant social pressure to stay at your desk.",
    cons: "Awkwardness on camera, fixed session start times, and no visibility into what you actually finished.",
    bestWhen: "You need live body-doubling for a scheduled 50-minute block.",
  },
  {
    option: "AI Coach (FlowState)",
    pros: "24/7 availability, data-driven feedback on your focus telemetry, and zero scheduling friction.",
    cons: "No physical presence—it cannot sit across from you in a library.",
    bestWhen: "You study late at night or solo and want instant accountability tied to your real task and timer data.",
  },
];

const COACH_TONES = [
  {
    tone: "Reality Check (Brutal)",
    summary:
      "Cuts through excuses with direct, unfiltered feedback when you abandon a timer early or leave your daily blueprint unfinished.",
    badge: "Direct",
  },
  {
    tone: "Tactical (Action-oriented)",
    summary:
      "Breaks stalled assignments into concrete next steps—telling you what to tackle in the next 25 or 50 minutes to regain momentum.",
    badge: "Practical",
  },
  {
    tone: "Stoic (Philosophical)",
    summary:
      "Keeps you grounded in long-term discipline, emotional steadiness, and doing the work regardless of how motivated you feel.",
    badge: "Grounded",
  },
];

const FAQS = [
  {
    question: "Is the AI coach free to use?",
    answer:
      "Yes. FlowState's AI accountability coach is included for free alongside the focus timer, daily blueprint, and distraction blocker.",
  },
  {
    question: "Does it read my personal messages?",
    answer:
      "No, it only reads your focus session data—such as your completed sprints, daily tasks, and consistency streak—so it can give relevant study feedback without touching private messages or unrelated browsing.",
  },
  {
    question: "How does it keep me accountable?",
    answer:
      "By pointing out missed tasks and streaks in real time. When you skip a planned sprint, hit the Panic Button, or leave MITs incomplete, the coach calls out the pattern based on your actual session ledger.",
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "ai accountability partner for studying",
    "ai study coach",
    "accountability partner for students",
    "ai accountability coach",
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

export default function AiAccountabilityPartnerForStudentsPage() {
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
            <span>Launch AI Coach</span>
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
                AI Accountability Guide
              </span>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                5 min read
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">Updated December 2026</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
              {PAGE_TITLE}
            </h1>

            <AnswerBox>{ANSWER_TEXT}</AnswerBox>
          </header>

          {/* Section 1: What an AI coach does (and doesn't do) */}
          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              What an AI coach does (and doesn&apos;t do)
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-emerald-950/20 border border-emerald-500/25 rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>What it does</span>
                </div>
                <ul className="space-y-2.5 text-slate-200 text-sm sm:text-base">
                  <li>Tracks your actual focus time and completed study sprints.</li>
                  <li>Gives immediate feedback when you stall or abandon a session.</li>
                  <li>Holds you to your daily blueprint and Most Important Tasks.</li>
                </ul>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm uppercase tracking-wider">
                  <XCircle className="w-4 h-4" />
                  <span>What it doesn&apos;t do</span>
                </div>
                <ul className="space-y-2.5 text-slate-300 text-sm sm:text-base">
                  <li>Do the studying or problem sets for you.</li>
                  <li>Replace the need for personal discipline and showing up daily.</li>
                </ul>
              </div>
            </div>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Want a closer look at how FlowState&apos;s coaching loop works alongside focus
              telemetry? Explore our dedicated{" "}
              <Link
                href="/ai-accountability-partner"
                className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
              >
                AI Accountability Partner
              </Link>{" "}
              overview.
            </p>
          </section>

          {/* Section 2: AI Coach vs. Study Buddy vs. Co-working sessions */}
          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              AI Coach vs. Study Buddy vs. Co-working sessions
            </h2>

            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-slate-900/40">
              <table className="w-full text-left border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-zinc-900/70 text-slate-200">
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Method</th>
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Pros</th>
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Cons</th>
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Best When</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-slate-300">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.option} className="align-top hover:bg-white/[0.02] transition">
                      <td className="py-4 px-4 sm:px-5 font-semibold text-white whitespace-nowrap">
                        {row.option}
                      </td>
                      <td className="py-4 px-4 sm:px-5 text-emerald-300/90">{row.pros}</td>
                      <td className="py-4 px-4 sm:px-5 text-slate-400">{row.cons}</td>
                      <td className="py-4 px-4 sm:px-5">{row.bestWhen}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              If you have been relying on passive gamified timers like virtual trees, see how
              structured accountability compares in{" "}
              <Link
                href="/vs/forest"
                className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
              >
                FlowState vs Forest
              </Link>
              .
            </p>
          </section>

          {/* Section 3: The 3 AI Coach Tones in FlowState */}
          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              The 3 AI Coach Tones in FlowState
            </h2>

            <div className="grid gap-4 sm:grid-cols-3">
              {COACH_TONES.map((item, index) => {
                const icons = [Flame, Target, Compass];
                const ToneIcon = icons[index] ?? Bot;
                return (
                  <div
                    key={item.tone}
                    className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                        <ToneIcon className="w-4 h-4 text-emerald-400" />
                      </div>
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-zinc-900 border border-white/10 text-slate-300">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-white">{item.tone}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.summary}</p>
                  </div>
                );
              })}
            </div>

            {/* Primary CTA */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500/10 via-zinc-900/80 to-indigo-500/10 border border-emerald-500/20 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  24/7 study accountability
                </div>
                <p className="text-lg font-semibold text-white">
                  Pair your next study block with FlowState&apos;s AI Coach
                </p>
                <p className="text-sm text-slate-400">
                  Set your daily blueprint, block distractions, and get real-time feedback for free.
                </p>
              </div>
              <Link
                href="/?launch=1"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition shrink-0"
              >
                <span>Start Focus Session</span>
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
