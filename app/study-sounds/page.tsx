import type { Metadata } from "next";
import Link from "next/link";
import {
  Zap,
  ArrowLeft,
  Headphones,
  CloudRain,
  Music,
  Radio,
  Brain,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import SoundscapePlayer from "@/components/SoundscapePlayer";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

export const metadata: Metadata = {
  title: "Free Ambient Sounds for Studying: Rain, Lo-Fi & Focus Noise",
  description:
    "Listen to free rain sounds, lo-fi beats, and alpha waves to improve focus. Pair it with a Pomodoro timer and website blocker.",
  keywords: [
    "rain sounds for studying",
    "lofi study music",
    "study sounds",
    "ambient noise for focus",
  ],
  alternates: {
    canonical: "https://flowstate-deepwork.vercel.app/study-sounds",
  },
  openGraph: {
    title: "Free Ambient Sounds for Studying: Rain, Lo-Fi & Focus Noise",
    description:
      "Listen to free rain sounds, lo-fi beats, and alpha waves to improve focus. Pair it with a Pomodoro timer and website blocker.",
    url: "https://flowstate-deepwork.vercel.app/study-sounds",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Ambient Sounds for Studying: Rain, Lo-Fi & Focus Noise",
    description:
      "Listen to free rain sounds, lo-fi beats, and alpha waves to improve focus. Pair it with a Pomodoro timer and website blocker.",
  },
};

export default function StudySoundsPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Free Ambient Sounds for Studying: Rain, Lo-Fi, and Focus Noise",
    description:
      "Listen to free rain sounds, lo-fi beats, and alpha waves to improve focus. Pair it with a Pomodoro timer and website blocker.",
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
      "@id": "https://flowstate-deepwork.vercel.app/study-sounds",
    },
  };

  const softwareAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FlowState Study Sounds Player",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Web, Chrome, Microsoft Edge",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "Free browser-based ambient sound player featuring synthetic rain noise, lo-fi study beats, and alpha waves integrated with FlowState's Pomodoro timer and website blocker.",
    url: "https://flowstate-deepwork.vercel.app/study-sounds",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Article & SoftwareApplication Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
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
            href="/?launch=1"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900/80 border border-white/10 hover:border-emerald-500/30 transition shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Open Focus Timer</span>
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
                <Headphones className="w-3.5 h-3.5" />
                Interactive Focus Audio
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">Zero Ads • Instant Playback</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Free Ambient Sounds for Studying: Rain, Lo-Fi, and Focus Noise
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Searching for study music on YouTube usually drops you right next to Shorts, comment sections, and autoplay rabbit holes. Use FlowState&apos;s built-in audio player below to stream distraction-free rain noise, lo-fi beats, and alpha waves directly in your browser.
            </p>
          </div>

          {/* Interactive SoundscapePlayer Embed */}
          <section className="bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-emerald-950/30 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 backdrop-blur-sm space-y-5 shadow-[0_0_30px_rgba(16,185,129,0.12)]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                <Volume2 className="w-4 h-4" />
                <span>Live Interactive Soundboard</span>
              </div>
              <span className="text-xs text-slate-400">
                Click any soundscape to start playing immediately
              </span>
            </div>

            <SoundscapePlayer />

            <p className="text-xs text-slate-400 leading-relaxed">
              Tip: Your selected soundscape syncs automatically when you launch the full{" "}
              <Link href="/?launch=1" className="text-emerald-400 hover:underline font-medium">
                FlowState Pomodoro Timer &amp; Website Blocker
              </Link>
              .
            </p>
          </section>

          {/* Science Section: Why Ambient Noise Helps You Focus */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Brain className="w-6 h-6 text-indigo-400 shrink-0" />
                Why Ambient Noise Helps You Focus
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm space-y-3">
                <h3 className="text-lg font-bold text-white">
                  Acoustic Masking Stops Context Switching
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Dead silence makes sudden environmental sounds—door slams, hallway chatter, or keyboard clatter—trigger your brain&apos;s orienting reflex. Steady ambient noise raises the acoustic floor so minor spikes no longer break your working memory.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm space-y-3">
                <h3 className="text-lg font-bold text-white">
                  Moderate Arousal Without Lyric Interference
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Songs with vocals compete directly with the language centers you use for reading, writing, and debugging code. Instrumental lo-fi beats and filtered rain noise provide steady rhythmic stimulation without stealing verbal bandwidth.
                </p>
              </div>
            </div>
          </section>

          {/* Sound Guide */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Sparkles className="w-6 h-6 text-emerald-400 shrink-0" />
                Sound Guide: Pick the Right Noise for Your Task
              </h2>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                  <CloudRain className="w-5 h-5 text-sky-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Rain for Reading</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Low-pass filtered rain noise has zero melody or tempo shifts. It is ideal for dense textbook reading, essay drafting, memorization, and exam prep where every ounce of verbal focus matters.
                </p>
              </div>

              <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Music className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Lo-Fi for Coding</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Soft, predictable lo-fi beats create forward momentum during long programming sprints, problem sets, and spreadsheet work—helping you stay seated and rhythmic without distracting lyrics.
                </p>
              </div>

              <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <Radio className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold text-white">Alpha Waves for Deep Flow</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Gentle alpha-wave ambient tracks are tuned for relaxed alertness—great when you are overcoming task paralysis, brainstorming architecture, or settling into a 50-minute deep work block.
                </p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-8 sm:p-10 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Pair Audio with Timer + Website Blocker</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Lock In Your Study Environment
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Ambient sounds work best when distractions are blocked. Launch the full FlowState workspace to pair these soundscapes with a Pomodoro sprint timer and automatic site blocking.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/?launch=1"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>Launch FlowState Timer Free</span>
                </Link>

                <Link
                  href="/?launch=1"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span>Start Focus Session</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES.filter(
              (article) => article.href !== "/study-sounds"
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
