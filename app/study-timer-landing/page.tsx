import type { Metadata } from "next";
import Link from "next/link";
import {
  Zap,
  ArrowLeft,
  ArrowRight,
  Timer,
  ShieldCheck,
  Bot,
  Target,
  Sliders,
  Headphones,
  Flame,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Lock,
  Layers,
} from "lucide-react";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

export const metadata: Metadata = {
  title: "Study Timer — Free Online Pomodoro Timer with Website Blocker",
  description:
    "A free study timer that actually blocks distractions. Use the Pomodoro technique with an AI coach and hard website blocker. No download required.",
  keywords: [
    "study timer",
    "online study timer",
    "free study timer",
    "pomodoro study timer",
  ],
  alternates: {
    canonical: "https://flowstate-deepwork.vercel.app/study-timer-landing",
  },
  openGraph: {
    title: "Study Timer — Free Online Pomodoro Timer with Website Blocker",
    description:
      "A free study timer that actually blocks distractions. Use the Pomodoro technique with an AI coach and hard website blocker. No download required.",
    url: "https://flowstate-deepwork.vercel.app/study-timer-landing",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Study Timer — Free Online Pomodoro Timer with Website Blocker",
    description:
      "A free study timer that actually blocks distractions. Use the Pomodoro technique with an AI coach and hard website blocker. No download required.",
  },
};

const FAQ_ITEMS = [
  {
    question: "Is it free?",
    answer:
      "Yes. FlowState is 100% free to use. You get full access to the online study timer, custom Pomodoro intervals, daily blueprint and MIT tracking, ambient study soundscapes, AI accountability coaching, and the allowlist website blocker with no credit card or subscription required.",
  },
  {
    question: "Does it work on Chrome?",
    answer:
      "Yes. The FlowState web app runs directly in Google Chrome (as well as Microsoft Edge, Brave, Arc, and other modern browsers) with no download required. If you want hard website blocking enforced across browser tabs during your study timer, you can pair it with the optional FlowState Chrome extension.",
  },
  {
    question: "Can I use it without the extension?",
    answer:
      "Yes. You can launch and use the online study timer, Pomodoro intervals, ambient soundscapes, MIT task planner, streaks, and AI accountability coach directly in your browser without installing anything. Installing the companion extension is optional and only needed when you want automated allowlist website blocking during active sessions.",
  },
];

export default function StudyTimerLandingPage() {
  const softwareAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FlowState Study Timer",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Web, Chrome, Microsoft Edge",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "A free online study timer that combines the Pomodoro technique with an AI accountability coach and a hard allowlist website blocker.",
    url: "https://flowstate-deepwork.vercel.app/study-timer-landing",
    featureList: [
      "Customizable Pomodoro and deep work study timer",
      "Allowlist website blocker for Chrome and Edge",
      "AI accountability coach and session feedback",
      "Most Important Task (MIT) daily blueprint tracking",
      "Built-in ambient study soundscapes",
      "Daily consistency streaks",
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* SoftwareApplication & FAQPage Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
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
              <span>Start Your Study Session</span>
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
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Timer className="w-3.5 h-3.5" />
                Free Online Study Timer
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">No Download Required</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
              The Study Timer That Actually Blocks Distractions
            </h1>

            {/* AnswerBox */}
            <div className="bg-slate-900/50 border border-emerald-500/25 rounded-2xl p-6 sm:p-7 backdrop-blur-sm text-slate-200 leading-relaxed text-base sm:text-lg shadow-lg shadow-emerald-950/20">
              <p>
                FlowState is a free online study timer that combines the Pomodoro technique with an AI accountability coach and a hard website blocker. Unlike passive timers, it actively prevents you from visiting distracting sites during study sessions.
              </p>
            </div>

            {/* Hero Primary CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/?launch=1"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/25"
              >
                <Zap className="w-4 h-4 fill-slate-950" />
                <span>Start Your Study Session</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-xs sm:text-sm text-slate-400 text-center sm:text-left">
                100% free • Works in your browser in seconds
              </span>
            </div>
          </section>

          {/* H2: Why use a study timer? */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Why use a study timer?
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              Unstructured study sessions invite procrastination and mental fatigue. When your brain sees an endless four-hour textbook block, it looks for any excuse to switch tabs. A dedicated study timer replaces vague effort with clear, measurable focus sprints.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Deep Focus</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Knowing the clock is running creates healthy urgency. You commit to one subject or problem set at a time instead of multitasking across ten tabs.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <Timer className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Pomodoro Technique</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Structured intervals—like 25/5 or 50/10 minutes—give your working memory scheduled recovery breaks so you retain more without burning out.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <Flame className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">Daily Consistency</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Tracking completed focus blocks turns studying into a repeatable daily habit, helping you build momentum before exams instead of cramming.
                </p>
              </div>
            </div>
          </section>

          {/* H2: What makes FlowState different from other study timers? */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                What makes FlowState different from other study timers?
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              Standard Pomodoro websites are passive stopwatches—they keep ticking even if you spend 20 minutes on YouTube Shorts or Reddit. FlowState pairs your timer with active guardrails and accountability.
            </p>

            <div className="space-y-4">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 flex flex-col sm:flex-row gap-4 sm:items-start">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-white">
                    Allowlist Website Blocking
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Instead of playing whack-a-mole with a blocklist, FlowState lets you lock down distracting websites by default and only allow the exact portals, docs, or lecture links you need for your study block.
                  </p>
                </div>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 flex flex-col sm:flex-row gap-4 sm:items-start">
                <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-indigo-400" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-white">
                    Built-in AI Accountability Coach
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    FlowState&apos;s AI coach reviews your daily blueprint, helps you break overwhelming assignments into realistic blocks, and gives direct feedback after your study sessions so you stay honest with your goals.
                  </p>
                </div>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 flex flex-col sm:flex-row gap-4 sm:items-start">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-white">
                    MIT (Most Important Task) Tracking
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Busywork feels productive until exam day. FlowState anchors every timer session to your Most Important Tasks so your focus minutes go directly toward high-impact studying.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* H2: How to use the study timer */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                How to use the study timer
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3 relative">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-sm font-bold">
                  1
                </span>
                <h3 className="text-lg font-semibold text-white">
                  Set Your Blueprint
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Add your Most Important Tasks (MITs) for the day and choose which study websites are allowed during your session.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3 relative">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-sm font-bold">
                  2
                </span>
                <h3 className="text-lg font-semibold text-white">
                  Start the Timer
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Pick a Pomodoro or custom deep work duration, turn on optional study soundscapes, and hit start. Distractions are locked out automatically.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3 relative">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 text-sm font-bold">
                  3
                </span>
                <h3 className="text-lg font-semibold text-white">
                  Get AI Feedback
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Log what you accomplished when the sprint ends. Your AI accountability coach helps you reflect, adjust, and keep your streak alive.
                </p>
              </div>
            </div>
          </section>

          {/* H2: Study timer features */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Study timer features
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Sliders className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Custom Durations
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Switch effortlessly between classic 25/5 Pomodoro sprints, 50/10 exam blocks, or 90-minute deep work sessions tailored to your energy.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <Headphones className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Ambient Soundscapes
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Mask background noise with built-in rain sounds, lo-fi beats, and focus audio—no need to open YouTube or Spotify and risk getting sidetracked.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Streaks &amp; Heatmaps
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Visualize every completed study session on your consistency heatmap and maintain daily streaks that keep you showing up.
                </p>
              </div>
            </div>
          </section>

          {/* H2: FAQ */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <HelpCircle className="w-6 h-6 text-indigo-400 shrink-0" />
                <span>FAQ</span>
              </h2>
            </div>

            <div className="space-y-4">
              {FAQ_ITEMS.map((item) => (
                <div
                  key={item.question}
                  className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-2"
                >
                  <h3 className="text-lg font-semibold text-white">
                    {item.question}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Conversion CTA */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-8 sm:p-10">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Free Online Study Timer • Blocker + AI Coach</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Ready for Distraction-Free Studying?
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Launch FlowState in your browser right now—no download required, 100% free, and built to keep you locked in until your study block is done.
              </p>

              <div className="pt-2">
                <Link
                  href="/?launch=1"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Sparkles className="w-4 h-4 fill-slate-950" />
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
            subheading="Explore our guides on deep work, Pomodoro timers, and blocking distractions."
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
