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
  Bot,
  Globe,
  Layers,
  ShieldAlert,
} from "lucide-react";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

export const metadata: Metadata = {
  title: "Best Focus Sites for Deep Work (Free & Paid)",
  description:
    "Discover the best focus sites to eliminate distractions and enter deep work. Compare FlowState, Forest, and Cold Turkey.",
  keywords: [
    "focus sites",
    "focus websites",
    "best focus sites",
    "deep work sites",
  ],
  alternates: {
    canonical: "https://flowstate-deepwork.vercel.app/focus-sites",
  },
  openGraph: {
    title: "Best Focus Sites for Deep Work (Free & Paid)",
    description:
      "Discover the best focus sites to eliminate distractions and enter deep work. Compare FlowState, Forest, and Cold Turkey.",
    url: "https://flowstate-deepwork.vercel.app/focus-sites",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Focus Sites for Deep Work (Free & Paid)",
    description:
      "Discover the best focus sites to eliminate distractions and enter deep work. Compare FlowState, Forest, and Cold Turkey.",
  },
};

export default function FocusSitesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Focus Sites for Deep Work (Free & Paid)",
    description:
      "Discover the best focus sites to eliminate distractions and enter deep work. Compare FlowState, Forest, and Cold Turkey.",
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
      "@id": "https://flowstate-deepwork.vercel.app/focus-sites",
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
                <Globe className="w-3.5 h-3.5" />
                Deep Work Websites Guide
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">Free &amp; Paid Tools Compared</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
              Best Focus Sites for Deep Work (Free &amp; Paid)
            </h1>

            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 backdrop-blur-sm text-slate-300 leading-relaxed text-base sm:text-lg space-y-4">
              <p>
                Entering deep work inside a modern web browser is harder than ever. Every research tab sits milliseconds away from algorithmic feeds engineered to hijack your attention.
              </p>
              <p>
                In this guide, we explain what <strong>focus sites</strong> are, compare <strong>FlowState, Forest, and Cold Turkey</strong>, and show why pairing an AI accountability coach with a hard website blocker is the fastest way to protect your deep work sessions.
              </p>
            </div>
          </div>

          {/* Section 1: What Are Focus Sites? */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Layers className="w-6 h-6 text-emerald-400 shrink-0" />
                What Are Focus Sites?
              </h2>
            </div>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-bold bg-slate-900/50 border border-white/[0.06] rounded-xl p-5">
              Focus sites are browser-based workspaces engineered to help you enter deep work without downloading heavy desktop software. Unlike standard to-do lists, the best focus websites combine structured sprint timers, ambient soundscapes, and distraction defense so you can protect your attention directly inside your everyday browser.
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-5 space-y-2">
                <h3 className="font-bold text-white text-sm">1. Structured Timers</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Time-boxed deep work and Pomodoro sprints that break long sessions into sustainable intervals.
                </p>
              </div>
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-5 space-y-2">
                <h3 className="font-bold text-white text-sm">2. Distraction Blocking</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Active safeguards that stop YouTube Shorts, Instagram Reels, and Reddit from derailing your tab flow.
                </p>
              </div>
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-5 space-y-2">
                <h3 className="font-bold text-white text-sm">3. Cognitive Clarity</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Task blueprints, ambient audio, and accountability prompts that eliminate decision fatigue before you start.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Comparing FlowState, Forest, and Cold Turkey */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Award className="w-6 h-6 text-emerald-400 shrink-0" />
                FlowState vs. Forest &amp; Cold Turkey: Focus Sites Compared
              </h2>
            </div>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-bold bg-slate-900/50 border border-white/[0.06] rounded-xl p-5">
              We compared FlowState against Forest and Cold Turkey across pricing, distraction blocking, and accountability. While Forest gamifies mobile restraint and Cold Turkey charges for strict desktop lockouts, FlowState delivers a 100% free browser-first system with surgical site blocking, deep work timers, and real-time AI coaching.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-white/[0.06] bg-slate-900/40 backdrop-blur-sm">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-900/80 text-xs uppercase tracking-wider text-slate-400 border-b border-white/[0.06]">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold text-white">
                      Tool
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
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" /> Hard Blocker (Shorts, Reels, Reddit)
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
                    <td className="px-5 py-4 font-medium text-white">Cold Turkey</td>
                    <td className="px-5 py-4 text-slate-300">Free / $39 One-time</td>
                    <td className="px-5 py-4 text-emerald-400 font-medium">
                      System-wide desktop lockout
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

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-slate-900/40 border border-emerald-500/30 rounded-2xl p-5 space-y-2">
                <h3 className="font-bold text-emerald-400 text-base">FlowState</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Best for browser-based deep work. Combines surgical URL blocking, structured timers, and AI coaching completely free.
                </p>
              </div>
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-5 space-y-2">
                <h3 className="font-bold text-white text-base">Forest</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Best for phone habits. Growing virtual trees encourages putting your phone down, though desktop blocking is limited.
                </p>
              </div>
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-5 space-y-2">
                <h3 className="font-bold text-white text-base">Cold Turkey</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Best for paid desktop lockouts. Very strict blocking on Windows/macOS, but lacks an AI coach and locks key features behind $39.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Highlighting the AI Coach + Hard Blocker Combo */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Bot className="w-6 h-6 text-indigo-400 shrink-0" />
                Why the AI Coach + Hard Blocker Combo Wins
              </h2>
            </div>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-bold bg-indigo-950/20 border border-indigo-500/30 rounded-xl p-5">
              Most focus websites only solve half the problem—either blocking URLs or counting down minutes. FlowState pairs a hard distraction blocker with an interactive AI accountability coach. It stops impulsive YouTube Shorts clicks while helping you break overwhelming projects into concrete, frictionless starting steps.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <ShieldAlert className="w-5 h-5 shrink-0" />
                  <span>Hard Blocker Defense</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Automatically locks down distracting feeds like YouTube Shorts, Instagram Reels, and Reddit during active sprints—while keeping your research docs and lecture videos accessible.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-indigo-400 font-bold">
                  <Sparkles className="w-5 h-5 shrink-0" />
                  <span>AI Accountability Coach</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Defeats task paralysis before it triggers procrastination. Get instant task deconstruction, realistic sprint targets, and direct accountability whenever your focus slips.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: CTA Section */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-8 sm:p-10">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% Free Deep Work Workspace</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Enter Deep Work With FlowState&apos;s Free Focus Timers
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-bold">
                Ready to leave passive countdown tabs behind? Start using FlowState&apos;s browser-based workspace to block algorithmic feeds, structure your daily sprints, and stay accountable with AI coaching. Choose the timer tailored to your workflow and launch your next distraction-free deep work session in seconds, or read our comparison of{" "}
                <Link
                  href="/blog/concentration-apps-that-block-websites"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  concentration apps that block websites
                </Link>{" "}
                or launch our{" "}
                <Link
                  href="/blog/free-focus-website-timer-rain-sounds"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  free focus website with timer and rain sounds (no download)
                </Link>
                .
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/deep-work-timer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>Launch Deep Work Timer</span>
                </Link>

                <Link
                  href="/adhd-focus-timer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-white/[0.06] hover:border-white/20 transition-colors"
                >
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span>Try ADHD Focus Timer</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES.filter(
              (article) => article.href !== "/focus-sites"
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
