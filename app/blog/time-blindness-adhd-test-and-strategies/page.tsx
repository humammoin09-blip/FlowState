import type { Metadata } from "next";
import Link from "next/link";
import {
  Zap,
  ArrowLeft,
  Clock,
  Brain,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  ListChecks,
  Sparkles,
} from "lucide-react";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";
import TimeBlindnessQuiz from "./TimeBlindnessQuiz";

export const metadata: Metadata = {
  title: "Time Blindness in ADHD: Signs, Test, and 7 Strategies",
  description:
    "Do you struggle to estimate how much time has passed? Take our quick time blindness self-check and learn 7 strategies to manage it.",
  keywords: [
    "time blindness adhd",
    "am i time blind test",
    "adhd time management",
  ],
  alternates: {
    canonical:
      "https://flowstate-deepwork.vercel.app/blog/time-blindness-adhd-test-and-strategies",
  },
  openGraph: {
    title: "Time Blindness in ADHD: Signs, Test, and 7 Strategies",
    description:
      "Do you struggle to estimate how much time has passed? Take our quick time blindness self-check and learn 7 strategies to manage it.",
    url: "https://flowstate-deepwork.vercel.app/blog/time-blindness-adhd-test-and-strategies",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Time Blindness in ADHD: Signs, Test, and 7 Strategies",
    description:
      "Do you struggle to estimate how much time has passed? Take our quick time blindness self-check and learn 7 strategies to manage it.",
  },
};

export default function TimeBlindnessAdhdPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Time Blindness in ADHD: Signs, a Quick Self-Check, and 7 Fixes",
    description:
      "Do you struggle to estimate how much time has passed? Take our quick time blindness self-check and learn 7 strategies to manage it.",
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
    datePublished: "2026-12-09T00:00:00Z",
    dateModified: "2026-12-09T00:00:00Z",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://flowstate-deepwork.vercel.app/blog/time-blindness-adhd-test-and-strategies",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is time blindness in ADHD?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Time blindness is an executive-function difficulty in sensing how much time has passed, estimating task duration, or feeling future deadlines as real. Common in ADHD, it makes five minutes of scrolling feel like seconds while turning open-ended work into sudden last-minute panic.",
        },
      },
      {
        "@type": "Question",
        name: "How can I tell if I am time blind?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Common signs include losing 30 to 60 minutes on a quick phone or browser check, consistently underestimating how long daily tasks take, experiencing waiting-mode paralysis before appointments, and needing urgent deadlines to initiate work.",
        },
      },
      {
        "@type": "Question",
        name: "What is the best timer strategy for ADHD time blindness?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Externalize time with a visible countdown timer paired with a website blocker. Using structured 25-minute or 50-minute sprints in FlowState makes passing minutes visible on screen and prevents hyperfocus or social feed drift.",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Article & FAQPage Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Atmospheric Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[140px] opacity-60" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[140px] opacity-60" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-slate-100 hover:text-white transition group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-indigo-600 p-[1px] shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center">
                <Zap className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight">FlowState</span>
              <span className="text-[10px] text-slate-400">Deep Work OS</span>
            </div>
          </Link>

          <Link
            href="/adhd-focus-timer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900/80 border border-white/10 hover:border-emerald-500/30 transition shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>ADHD Focus Timer</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <article className="space-y-12">
          {/* Hero & Title */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Brain className="w-3.5 h-3.5" />
                ADHD Executive Function Guide
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">Self-Check + 7 Practical Fixes</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Time Blindness in ADHD: Signs, a Quick Self-Check, and 7 Fixes
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              For many people with ADHD, time only exists in two buckets: <em>&ldquo;Right Now&rdquo;</em> and <em>&ldquo;Not Right Now.&rdquo;</em> When your internal clock goes offline, five minutes of checking tabs turns into an hour, and deadlines sneak up out of nowhere.
            </p>
          </div>

          {/* Section 1: What is Time Blindness? */}
          <section className="space-y-5">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Clock className="w-6 h-6 text-emerald-400 shrink-0" />
                What is Time Blindness?
              </h2>
            </div>

            {/* Bold 40-60 word direct answer summary */}
            <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-5 text-emerald-100 text-sm sm:text-base leading-relaxed">
              <p>
                <strong>
                  Time blindness is an executive-function difficulty in sensing how much time has passed, estimating task duration, or feeling future deadlines as real. Common in ADHD, it makes five minutes of scrolling feel like seconds while turning open-ended work into sudden last-minute panic.
                </strong>
              </p>
            </div>
          </section>

          {/* Section 2: Interactive Self-Check Quiz */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <ListChecks className="w-6 h-6 text-indigo-400 shrink-0" />
                Interactive Self-Check Quiz
              </h2>
            </div>

            {/* Bold 40-60 word summary */}
            <div className="bg-slate-900/60 border border-indigo-500/20 rounded-xl p-4 text-slate-200 text-sm leading-relaxed">
              <p>
                <strong>
                  Wondering whether your lateness or missed deadlines stem from ADHD time blindness rather than poor effort? Answer the five quick radio-button questions below to check common daily patterns, see your instant score, and identify which external time anchors will help you most right away.
                </strong>
              </p>
            </div>

            <TimeBlindnessQuiz />
          </section>

          {/* Section 3: 7 Strategies to Fix Time Blindness */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Sparkles className="w-6 h-6 text-emerald-400 shrink-0" />
                7 Strategies to Fix Time Blindness
              </h2>
            </div>

            {/* Bold 40-60 word summary */}
            <div className="bg-slate-900/60 border border-emerald-500/20 rounded-xl p-4 text-slate-200 text-sm leading-relaxed">
              <p>
                <strong>
                  You cannot fix time blindness by trying harder to feel the clock internally; you have to externalize time into your physical and digital environment. These seven practical strategies—from visual countdowns and buffer blocks to hard tab limits—make passing minutes visible before hyperfocus or avoidance derails your day.
                </strong>
              </p>
            </div>

            <div className="grid gap-4">
              {[
                {
                  title: "1. Use Visual Countdown Timers (Not Just Digital Clocks)",
                  desc: "Seeing remaining time shrink visually on screen triggers urgency gently before a block ends.",
                },
                {
                  title: "2. Add 25% Transition Buffers Between Tasks",
                  desc: "ADHD brains underestimate switching costs. Pad every estimate by a quarter so one overrun does not collapse your afternoon.",
                },
                {
                  title: "3. Put Hard Blocks on Infinite-Scroll Feeds",
                  desc: "Algorithmic feeds like YouTube Shorts and TikTok are built to erase time perception. Block them automatically during focus blocks.",
                },
                {
                  title: "4. Anchor 'Waiting Mode' with Mini-Sprints",
                  desc: "If a meeting is in 45 minutes, set a 20-minute timer for one concrete micro-task so you do not freeze waiting for the clock.",
                },
                {
                  title: "5. Log Actual vs. Estimated Duration",
                  desc: "Briefly noting how long a task actually took calibrates your internal clock over a couple of weeks.",
                },
                {
                  title: "6. Use Audio Cues to Mark Time Passing",
                  desc: "Lo-fi playlists or 25-minute sprint chimes give your brain sensory milestones when visual focus is locked on code or reading.",
                },
                {
                  title: "7. Start with a 5-Minute 'Ugly Draft' Timer",
                  desc: "Shrink overwhelming tasks into a 5-minute entry sprint to bypass dopamine paralysis and build immediate momentum.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-900/50 border border-white/10 rounded-xl p-5 space-y-1.5"
                >
                  <h3 className="font-bold text-white text-base flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed pl-6">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: How FlowState's Timer Helps */}
          <section className="bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-emerald-950/30 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 backdrop-blur-sm space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              How FlowState&apos;s Timer Helps
            </h2>

            {/* Bold 40-60 word summary */}
            <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-4 text-emerald-100 text-sm leading-relaxed">
              <p>
                <strong>
                  FlowState turns invisible browser hours into structured, visible sprints built for ADHD brains. Its always-visible countdown timer, automatic distraction blocker, and AI accountability coach work together to interrupt hyperfocus rabbit holes, prevent sudden time loss on infinite feeds, and keep your current task anchored on screen.
                </strong>
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Instead of juggling separate timer apps, site blockers, and to-do lists, FlowState ties your active sprint directly to your browser guardrails—so when you start a 25-minute block, time stays visible and distractions stay closed.
            </p>
          </section>

          {/* CTA Section */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-8 sm:p-10 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Externalize Time for ADHD Focus</span>
              </div>

              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Try FlowState&apos;s ADHD Focus Timer Free
              </p>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Pair a visual Pomodoro sprint timer with automated feed blocking and AI task deconstruction—built to support time-blind brains.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/adhd-focus-timer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>Explore ADHD Focus Timer</span>
                </Link>

                <Link
                  href="/adhd-focus-timer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span>See How It Works</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES.filter(
              (article) =>
                article.href !== "/blog/time-blindness-adhd-test-and-strategies"
            )}
            heading="Related Reading"
            subheading="Explore our complete cluster of deep work guides, blocker comparisons, and FAQs."
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
