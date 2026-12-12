import type { Metadata } from "next";
import Link from "next/link";
import {
  Zap,
  ArrowLeft,
  Check,
  X,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Award,
  AlertTriangle,
  Timer,
  BookOpen,
  ShieldAlert,
  EyeOff,
  Trees,
  Lock,
} from "lucide-react";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

export const metadata: Metadata = {
  title: "Best Concentration Apps for Studying (Free & Tested)",
  description:
    "Struggling to concentrate? We tested the best concentration apps. See why passive timers fail and active blockers work. FlowState is the top free choice.",
  keywords: [
    "concentration apps",
    "best concentration apps",
    "apps for concentration",
    "focus app",
  ],
  alternates: {
    canonical: "https://flowstate-deepwork.vercel.app/concentration-apps",
  },
  openGraph: {
    title: "Best Concentration Apps for Studying (Free & Tested)",
    description:
      "Struggling to concentrate? We tested the best concentration apps. See why passive timers fail and active blockers work. FlowState is the top free choice.",
    url: "https://flowstate-deepwork.vercel.app/concentration-apps",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Concentration Apps for Studying (Free & Tested)",
    description:
      "Struggling to concentrate? We tested the best concentration apps. See why passive timers fail and active blockers work. FlowState is the top free choice.",
  },
};

export default function ConcentrationAppsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Concentration Apps for Studying (Free & Tested)",
    description:
      "Struggling to concentrate? We tested the best concentration apps. See why passive timers fail and active blockers work. FlowState is the top free choice.",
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
    datePublished: "2026-12-08T00:00:00Z",
    dateModified: "2026-12-08T00:00:00Z",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://flowstate-deepwork.vercel.app/concentration-apps",
    },
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Article Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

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
            <span>Back to Dashboard</span>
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
                <BookOpen className="w-3.5 h-3.5" />
                Free &amp; Tested Concentration Guide
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">5 Focus Apps Benchmarked</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
              Best Concentration Apps for Studying (Free &amp; Tested)
            </h1>

            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 backdrop-blur-sm text-slate-300 leading-relaxed text-base sm:text-lg space-y-4">
              <p>
                Struggling to concentrate while studying on a laptop is rarely a motivation problem—it is an environment problem. With YouTube Shorts, Instagram Reels, and Reddit one click away from your lecture slides, willpower alone burns out in minutes.
              </p>
              <p>
                We tested the 5 most popular <strong>concentration apps</strong>—<strong>FlowState, Forest, Pomofocus, Cold Turkey, and Unhook</strong>—to see which tools actually protect your attention and why active blockers beat passive timers.
              </p>
            </div>
          </div>

          {/* Section 1: Why Passive Timers Fail */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0" />
                Why Passive Concentration Apps Fail (And Active Blockers Work)
              </h2>
            </div>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-bold bg-amber-950/20 border border-amber-500/30 rounded-xl p-5">
              Most concentration apps fail because they rely on passive willpower rather than active environment control. Countdown clocks and virtual trees cannot stop your muscle memory from opening YouTube Shorts or Reddit mid-sprint. After testing dozens of tools, we found that active browser blockers paired with structured timers dramatically outperform passive apps.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
                  <X className="w-4 h-4 shrink-0" />
                  <span>Passive Timers</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  A standard Pomodoro clock counts down in a background tab while you doomscroll. There is zero friction when you reflexively open distracting feeds.
                </p>
              </div>
              <div className="bg-slate-900/40 border border-emerald-500/30 rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Active Blockers</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Active blockers intercept distracting URLs the moment a focus sprint starts—keeping your study portals and lectures open while eliminating algorithmic traps.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Comparison Table */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Award className="w-6 h-6 text-emerald-400 shrink-0" />
                Comparison Table: 5 Best Concentration Apps Tested
              </h2>
            </div>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-bold bg-slate-900/50 border border-white/[0.06] rounded-xl p-5">
              We evaluated five popular concentration apps—FlowState, Forest, Pomofocus, Cold Turkey, and Unhook—across pricing, distraction blocking strength, and AI coaching. While single-purpose tools handle one piece of the puzzle, FlowState is the only 100% free platform combining hard website blocking, a deep work timer, and AI accountability.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-white/[0.06] bg-slate-900/40 backdrop-blur-sm">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-900/80 text-xs uppercase tracking-wider text-slate-400 border-b border-white/[0.06]">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold text-white">
                      App
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold text-slate-300">
                      Pricing
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold text-slate-300">
                      Blocking
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold text-slate-300">
                      AI Coach
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr className="bg-emerald-500/5">
                    <td className="px-5 py-4 font-bold text-emerald-400">
                      FlowState
                    </td>
                    <td className="px-5 py-4 font-semibold text-emerald-300">
                      100% Free
                    </td>
                    <td className="px-5 py-4 font-semibold text-emerald-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" /> Active Hard Blocker (Shorts, Reels, Reddit)
                      </span>
                    </td>
                    <td className="px-5 py-4 font-semibold text-emerald-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" /> Built-in AI Coach
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-medium text-white">Forest</td>
                    <td className="px-5 py-4 text-slate-300">Freemium / $3.99 iOS</td>
                    <td className="px-5 py-4 text-slate-400">
                      Basic allowlist (mobile-first)
                    </td>
                    <td className="px-5 py-4 text-rose-400">
                      <span className="inline-flex items-center gap-1.5">
                        <X className="w-4 h-4 shrink-0" /> No
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-medium text-white">Pomofocus</td>
                    <td className="px-5 py-4 text-slate-300">Free / Paid Pro</td>
                    <td className="px-5 py-4 text-rose-400">
                      <span className="inline-flex items-center gap-1.5">
                        <X className="w-4 h-4 shrink-0" /> None (Passive timer)
                      </span>
                    </td>
                    <td className="px-5 py-4 text-rose-400">
                      <span className="inline-flex items-center gap-1.5">
                        <X className="w-4 h-4 shrink-0" /> No
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-medium text-white">Cold Turkey</td>
                    <td className="px-5 py-4 text-slate-300">Free / $39 One-time</td>
                    <td className="px-5 py-4 text-emerald-400 font-medium">
                      Strict system-wide blocker
                    </td>
                    <td className="px-5 py-4 text-rose-400">
                      <span className="inline-flex items-center gap-1.5">
                        <X className="w-4 h-4 shrink-0" /> No
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-medium text-white">Unhook</td>
                    <td className="px-5 py-4 text-slate-300">Free</td>
                    <td className="px-5 py-4 text-slate-300">
                      YouTube UI feed hiding only
                    </td>
                    <td className="px-5 py-4 text-rose-400">
                      <span className="inline-flex items-center gap-1.5">
                        <X className="w-4 h-4 shrink-0" /> No
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: In-Depth Review of the 5 Apps */}
          <section className="space-y-8">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <ShieldAlert className="w-6 h-6 text-indigo-400 shrink-0" />
                In-Depth Review: Top 5 Concentration Apps for Studying
              </h2>
            </div>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-bold bg-slate-900/50 border border-white/[0.06] rounded-xl p-5">
              Each concentration app takes a different approach to keeping you on task, from gamified phone timers to strict desktop lockouts and feed removers. Below is our hands-on breakdown of FlowState, Forest, Pomofocus, Cold Turkey, and Unhook—highlighting where each tool shines and where it falls short during real study sessions.
            </p>

            {/* 1. FlowState */}
            <div className="bg-slate-900/40 border border-emerald-500/30 rounded-2xl p-6 sm:p-7 backdrop-blur-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      1. FlowState
                    </h3>
                    <p className="text-xs text-emerald-400 font-semibold">
                      100% Free • Active Blocker + Deep Work Timer + AI Coach
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                  Top Free Choice
                </span>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                FlowState is purpose-built for students and knowledge workers who study on a browser. Instead of locking your entire computer or acting as a passive clock, FlowState pairs a structured Pomodoro and deep work timer with surgical URL blocking (stopping YouTube Shorts, Instagram Reels, and Reddit while leaving lectures open) and a built-in AI Coach that breaks overwhelming assignments into actionable first steps.
              </p>
            </div>

            {/* 2. Forest */}
            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 backdrop-blur-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/[0.06] flex items-center justify-center">
                  <Trees className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">2. Forest</h3>
                  <p className="text-xs text-slate-400 font-semibold">
                    Freemium / $3.99 iOS • Gamified Phone Focus
                  </p>
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Forest turns focus into a game where staying off your phone grows virtual trees. It is great for building basic mobile habits, but its desktop Chrome extension only offers a lightweight allowlist/blocklist and lacks AI coaching or deep work planning.
              </p>
            </div>

            {/* 3. Pomofocus */}
            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 backdrop-blur-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/[0.06] flex items-center justify-center">
                  <Timer className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">3. Pomofocus</h3>
                  <p className="text-xs text-slate-400 font-semibold">
                    Free / Paid Pro • Minimalist Web Timer
                  </p>
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Pomofocus is a clean, customizable web Pomodoro timer with a simple task list. However, it is strictly passive—it does not block websites, hide algorithmic feeds, or provide AI accountability when you get stuck on hard coursework.
              </p>
            </div>

            {/* 4. Cold Turkey */}
            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 backdrop-blur-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/[0.06] flex items-center justify-center">
                  <Lock className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">4. Cold Turkey</h3>
                  <p className="text-xs text-slate-400 font-semibold">
                    Free / $39 One-time • System-Wide Desktop Blocker
                  </p>
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Cold Turkey is a heavyweight desktop blocker capable of locking down entire apps and websites on Windows and macOS. While effective for nuclear lockouts, key features like scheduling and app blocking sit behind a $39 paywall, and it offers no built-in AI study coach.
              </p>
            </div>

            {/* 5. Unhook */}
            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 backdrop-blur-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/[0.06] flex items-center justify-center">
                  <EyeOff className="w-5 h-5 text-rose-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">5. Unhook</h3>
                  <p className="text-xs text-slate-400 font-semibold">
                    Free • YouTube Feed &amp; Shorts Hider
                  </p>
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Unhook is a handy free browser extension that removes YouTube&apos;s recommended sidebar, comments, and Shorts shelf. It works well for YouTube specifically, but it has no focus timer, no AI coach, and does not block Instagram, Reddit, or other distracting sites.
              </p>
            </div>
          </section>

          {/* Section 4: Final Verdict */}
          <section className="bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-emerald-950/30 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 backdrop-blur-sm space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Award className="w-3.5 h-3.5" />
              <span>Final Verdict</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Final Verdict: Which Concentration App Should You Use?
            </h2>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-bold">
              Choosing the right concentration app depends on where you lose focus most often. Gamified timers help with phone habits, while paid desktop blockers enforce strict lockouts. However, for students and deep workers who want active blocking, structured sprints, and AI coaching without paying a cent, FlowState is the clear winner.
            </p>

            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-100 font-bold text-base sm:text-lg">
              FlowState is the best free alternative.
            </div>
          </section>

          {/* Section 5: CTA Section */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-8 sm:p-10">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Active Blocker + Timer • 100% Free</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Start Focusing With a Smarter Study &amp; Pomodoro Timer
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-bold">
                Stop relying on passive countdown clocks that let distracting tabs ruin your study momentum. Launch FlowState to combine surgical website blocking, ambient focus soundscapes, and an AI accountability coach in one free workspace. Pick the timer mode that fits your workflow and start your first deep work sprint, or compare{" "}
                <Link
                  href="/blog/concentration-apps-that-block-websites"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  concentration apps that actually block distracting websites
                </Link>
                .
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/study-timer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>Try the Free Study Timer</span>
                </Link>

                <Link
                  href="/pomodoro-timer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-white/[0.06] hover:border-white/20 transition-colors"
                >
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span>Explore the Pomodoro Timer</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES.filter(
              (article) => article.href !== "/concentration-apps"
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
