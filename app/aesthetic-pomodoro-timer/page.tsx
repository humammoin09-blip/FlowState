import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Headphones,
  Lock,
  Palette,
  ShieldCheck,
  Sparkles,
  SunMoon,
  Timer,
  Zap,
} from "lucide-react";
import AnswerBox from "@/components/seo/AnswerBox";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL = "https://flowstate-deepwork.vercel.app/aesthetic-pomodoro-timer";
const PAGE_TITLE =
  "Aesthetic Pomodoro Timer — Beautiful Study Timer with Blocker";
const PAGE_DESCRIPTION =
  "A beautiful, aesthetic Pomodoro timer with ambient sounds and a hard website blocker. Customize your study environment and stay focused.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "aesthetic pomodoro timer",
    "aesthetic timer",
    "beautiful study timer",
    "customizable study timer",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "FlowState",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Is it free?",
    answer:
      "Yes. FlowState's aesthetic Pomodoro timer, ambient soundscapes (Rain, Lo-Fi, Alpha waves), customizable focus themes, and built-in website blocker are 100% free to use with no subscription or download required.",
  },
  {
    question: "Can I change the look?",
    answer:
      "Yes. You can customize your study environment with distraction-free dark and ambient visual themes, adjust your Pomodoro or deep work timer intervals, and pair the interface with built-in Rain, Lo-Fi, or Alpha waves soundscapes.",
  },
  {
    question: "Does it work on Mac?",
    answer:
      "Yes. FlowState runs directly in any modern browser on macOS (including Chrome, Edge, Brave, Arc, and Safari). To enforce hard website and YouTube Shorts blocking across tabs on Mac, pair it with the FlowState browser extension in Chrome, Edge, or Brave.",
  },
];

export default function AestheticPomodoroTimerPage() {
  const softwareAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FlowState Aesthetic Pomodoro Timer",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Web, macOS, Windows, Chrome, Microsoft Edge",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "An aesthetic Pomodoro timer with customizable ambient sounds (Rain, Lo-Fi, Alpha waves), visual themes, and a hard allowlist website blocker.",
    url: PAGE_URL,
    featureList: [
      "Minimalist dark aesthetic Pomodoro timer interface",
      "Built-in Rain, Lo-Fi, and Alpha waves ambient soundscapes",
      "Customizable study timer durations and visual themes",
      "Allowlist and path-level website blocker",
      "Daily Most Important Task (MIT) blueprint tracking",
    ],
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* SoftwareApplication Schema */}
      <JsonLd data={softwareAppJsonLd} />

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

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900/80 border border-white/[0.06] hover:border-emerald-500/30 transition shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to App</span>
            </Link>

            <Link
              href="/?launch=1"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition shadow-sm shadow-emerald-500/20"
            >
              <span>Try the Aesthetic Study Timer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <article className="space-y-14">
          {/* Hero & AnswerBox */}
          <section className="space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                <Palette className="w-3.5 h-3.5" />
                Aesthetic Study Timer
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">Ambient Audio + Hard Blocker</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
              The Aesthetic Pomodoro Timer That Keeps You Focused
            </h1>

            <AnswerBox>
              FlowState is an aesthetic Pomodoro timer with customizable ambient sounds (Rain, Lo-Fi, Alpha waves) and a built-in website blocker. Unlike other aesthetic timers, it actually enforces focus by blocking distracting sites.
            </AnswerBox>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/?launch=1"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/25"
              >
                <Sparkles className="w-4 h-4 fill-slate-950" />
                <span>Try the Aesthetic Study Timer</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-xs sm:text-sm text-slate-400 text-center sm:text-left">
                Free in your browser • No download required
              </span>
            </div>
          </section>

          {/* H2: Why aesthetics matter for focus */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Why aesthetics matter for focus
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              Cluttered, harsh interfaces create subtle cognitive friction before you even start studying. A calm, intentional visual environment lowers resistance, signals to your brain that it&apos;s time for deep work, and makes returning to your desk every day something you actually look forward to.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <SunMoon className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Calm Visual Environment
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  FlowState replaces noisy banners and cluttered sidebars with a clean, eye-friendly dark canvas and soft atmospheric glow so your attention stays on your work, not the UI.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Timer className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Mood &amp; Ritual
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Pairing an aesthetic study timer with consistent audio and lighting cues builds a repeatable focus ritual—helping you drop into flow state faster on late nights or early mornings.
                </p>
              </div>
            </div>
          </section>

          {/* H2: Customize your study timer */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Customize your study timer
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              Every study session feels different. FlowState lets you shape both what you see and what you hear without ever leaving the timer tab.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Headphones className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Built-in Study Soundscapes
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Choose from Rain, Lo-Fi beats, Alpha waves, or pure silence directly inside your timer—no need to open YouTube or Spotify where thumbnails and recommendations tempt you away.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <Palette className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Themes &amp; Flexible Intervals
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Customize your visual theme and switch between classic 25/5 Pomodoro sprints, 50/10 study blocks, or 90-minute deep work sessions to match your energy and workload.
                </p>
              </div>
            </div>
          </section>

          {/* H2: The blocker that makes the difference */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                The blocker that makes the difference
              </h2>
            </div>

            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg">
              <p>
                Most aesthetic Pomodoro timers look great in a desk setup photo, but they do nothing when muscle memory opens a new tab to Instagram, Reddit, or YouTube Shorts.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-zinc-950/60 border border-white/[0.06] p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                    <Lock className="w-4 h-4" />
                    <span>Allowlist Mode</span>
                  </div>
                  <p className="text-sm text-slate-300">
                    Block distracting websites by default and permit only the exact study portals, docs, and tools you approve for your session.
                  </p>
                </div>

                <div className="rounded-xl bg-zinc-950/60 border border-white/[0.06] p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Surgical Path Blocking</span>
                  </div>
                  <p className="text-sm text-slate-300">
                    Keep recorded university lectures on{" "}
                    <code className="px-1 py-0.5 rounded bg-slate-800 text-emerald-300 text-xs">
                      youtube.com/watch?v=...
                    </code>{" "}
                    open while blocking{" "}
                    <code className="px-1 py-0.5 rounded bg-slate-800 text-rose-300 text-xs">
                      youtube.com/shorts/*
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* H2: FAQ */}
          <FaqSection items={FAQ_ITEMS} heading="FAQ" />

          {/* Bottom CTA */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-8 sm:p-10">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <Palette className="w-3.5 h-3.5" />
                <span>Aesthetic Study Timer + Hard Blocker • 100% Free</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Make Your Study Space Aesthetic and Distraction-Free
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Launch FlowState in seconds, pick your soundscape, and lock in your focus with a timer that actually protects your attention.
              </p>

              <div className="pt-2">
                <Link
                  href="/?launch=1"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Sparkles className="w-4 h-4 fill-slate-950" />
                  <span>Try the Aesthetic Study Timer</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES}
            heading="Related Reading"
            subheading="Explore our guides on ambient study sounds, Pomodoro timers, and blocking distractions."
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
