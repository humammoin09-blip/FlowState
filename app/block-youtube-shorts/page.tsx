import type { Metadata } from "next";
import Link from "next/link";
import {
  Zap,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sliders,
  EyeOff,
  Compass,
  Sparkles,
  PlaySquare,
} from "lucide-react";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

export const metadata: Metadata = {
  title: "Block YouTube Shorts Extension (Without Blocking Lectures)",
  description:
    "The only extension that blocks YouTube Shorts while keeping educational videos accessible. Install FlowState Blocker for Chrome and Edge.",
  keywords: [
    "block youtube shorts extension",
    "remove youtube shorts",
    "stop youtube shorts",
    "uphook alternative",
  ],
  alternates: {
    canonical: "https://flowstate-deepwork.vercel.app/block-youtube-shorts",
  },
  openGraph: {
    title: "Block YouTube Shorts Extension (Without Blocking Lectures)",
    description:
      "The only extension that blocks YouTube Shorts while keeping educational videos accessible. Install FlowState Blocker for Chrome and Edge.",
    url: "https://flowstate-deepwork.vercel.app/block-youtube-shorts",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Block YouTube Shorts Extension (Without Blocking Lectures)",
    description:
      "The only extension that blocks YouTube Shorts while keeping educational videos accessible. Install FlowState Blocker for Chrome and Edge.",
  },
};

export default function BlockYouTubeShortsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Block YouTube Shorts Without Blocking YouTube",
    description:
      "The only extension that blocks YouTube Shorts while keeping educational videos accessible. Install FlowState Blocker for Chrome and Edge.",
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
      "@id": "https://flowstate-deepwork.vercel.app/block-youtube-shorts",
    },
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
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
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-900/80 border border-white/10 hover:border-emerald-500/30 transition shadow-sm"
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
                <PlaySquare className="w-3.5 h-3.5" />
                Chrome &amp; Edge Extension
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">Surgical Shorts Blocking</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Block YouTube Shorts Without Blocking YouTube
            </h1>

            <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 sm:p-7 backdrop-blur-sm text-slate-300 leading-relaxed text-base sm:text-lg space-y-4">
              <p>
                You open YouTube to watch a 45-minute university lecture or coding tutorial, and a 30-second vertical clip on the shelf pulls you into an hour-long Shorts spiral. Most website blockers force a bad trade-off: ban all of <code>youtube.com</code> and lose your study material, or leave it open and lose your afternoon.
              </p>
              <p>
                FlowState Blocker solves this with surgical URL path blocking for Chrome and Microsoft Edge—removing YouTube Shorts while keeping full-length educational videos accessible.
              </p>
            </div>
          </div>

          {/* Section 1: The 40-word direct answer */}
          <section className="space-y-5">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Sparkles className="w-6 h-6 text-emerald-400 shrink-0" />
                The 40-Word Direct Answer
              </h2>
            </div>

            <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-2xl p-6 text-emerald-100 text-base leading-relaxed space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                What is the best way to block YouTube Shorts?
              </p>
              <p>
                <strong>
                  The best way to block YouTube Shorts without losing lectures is using a surgical path-blocking extension like FlowState Blocker. It intercepts youtube.com/shorts URLs and hides Shorts shelves automatically on Chrome and Edge while keeping standard educational videos and playlists open.
                </strong>
              </p>
            </div>
          </section>

          {/* Section 2: 3 Methods to Block Shorts */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Sliders className="w-6 h-6 text-indigo-400 shrink-0" />
                3 Methods to Block Shorts
              </h2>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Not all Shorts-blocking approaches actually stop impulsive scrolling. Here is how the three most common methods compare when you need YouTube for learning:
            </p>

            <div className="grid gap-5">
              {/* Method 1 */}
              <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 text-xs flex items-center justify-center font-bold">
                      1
                    </span>
                    Native YouTube Settings (&ldquo;Not Interested&rdquo; &amp; History Pause)
                  </h3>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                    Temporary Fix
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  YouTube lets you click &ldquo;Not interested&rdquo; on Shorts shelves or pause your Watch History to reduce homepage recommendations. However, there is no native toggle to permanently disable Shorts—the Shorts tab remains in the sidebar, and direct <code>/shorts</code> links still play immediately.
                </p>
                <div className="flex items-center gap-2 text-xs text-rose-400 pt-1">
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Shorts return in search results, channel tabs, and shared links.</span>
                </div>
              </div>

              {/* Method 2 */}
              <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 text-xs flex items-center justify-center font-bold">
                      2
                    </span>
                    UI Removers Like Unhook
                  </h3>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    CSS-Only Hiding
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Extensions like Unhook hide YouTube&apos;s visual elements—such as the Shorts shelf, sidebar recommendations, and comments—using browser styling rules. That helps declutter the interface, but it does not block other distracting sites like Reddit or Instagram Reels, nor does it pair with a focus timer or allowlist.
                </p>
                <div className="flex items-center gap-2 text-xs text-amber-300 pt-1">
                  <EyeOff className="w-4 h-4 shrink-0" />
                  <span>Great for hiding YouTube clutter, but leaves the rest of the web wide open.</span>
                </div>
              </div>

              {/* Method 3 */}
              <div className="bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-emerald-950/30 border border-emerald-500/30 rounded-2xl p-6 backdrop-blur-sm space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center font-bold">
                      3
                    </span>
                    FlowState Blocker (Surgical Path Blocking + Focus OS)
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Recommended
                  </span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  FlowState Blocker intercepts <code>youtube.com/shorts/*</code> at the route level while leaving <code>youtube.com/watch?v=...</code> lectures untouched. Better yet, it connects directly to your Pomodoro timer, allowlist mode, and cross-platform feed blocker (Instagram Reels, TikTok, Reddit) on both Chrome and Microsoft Edge.
                </p>
                <div className="flex items-center gap-2 text-xs text-emerald-400 pt-1">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Blocks Shorts routes, keeps lectures open, and protects your entire study session.</span>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Looking for Unhook? (Target 'uphook' misspelling) */}
          <section className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              <span>Uphook / Unhook Alternative</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Looking for Unhook?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              If you searched for <strong>uphook</strong>, <strong>uphook extension</strong>, or an <strong>uphook alternative</strong>, you are likely looking for <strong>Unhook</strong>—the popular browser add-on that hides YouTube Shorts and recommended feeds. It is one of the most common misspellings when people try to clean up YouTube.
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              While Unhook (often typed as <em>uphook</em>) is useful for hiding YouTube UI clutter, many students and remote workers find they still drift to Instagram Reels, X, or Reddit as soon as a task gets difficult. FlowState gives you the same clean Shorts-free YouTube experience <em>plus</em> a full allowlist website blocker, Pomodoro timer, and AI accountability coach—100% free for Chrome and Edge.
            </p>

            <div className="pt-2">
              <Link
                href="/vs/unhook"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition"
              >
                <span>Read the full FlowState vs. Unhook comparison</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* CTA Section */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-8 sm:p-10 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Free for Chrome &amp; Microsoft Edge</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Remove YouTube Shorts Without Losing Lectures
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Install FlowState Blocker, keep your tutorials and university lectures accessible, and stop losing hours to algorithmic Shorts feeds.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>Install FlowState Blocker Free</span>
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span>Launch FlowState Timer</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES.filter(
              (article) => article.href !== "/block-youtube-shorts"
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
