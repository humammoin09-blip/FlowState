import type { Metadata } from "next";
import Link from "next/link";
import {
  Zap,
  ArrowLeft,
  ShieldAlert,
  CheckCircle2,
  Bot,
  ShieldCheck,
  ArrowRight,
  Infinity as InfinityIcon,
  Layers,
  Smartphone,
  Timer,
  Lock,
} from "lucide-react";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

export const metadata: Metadata = {
  title: "How to Stop Doomscrolling When You Should Be Working",
  description:
    "Endless feeds are engineered to keep you scrolling. Learn 5 tactics to stop doomscrolling and reclaim your focus.",
  keywords: [
    "how to stop doomscrolling",
    "stop doomscrolling while working",
    "endless scrolling addiction",
  ],
  alternates: {
    canonical:
      "https://flowstate-deepwork.vercel.app/blog/how-to-stop-doomscrolling-at-your-desk",
  },
  openGraph: {
    title: "How to Stop Doomscrolling When You Should Be Working",
    description:
      "Endless feeds are engineered to keep you scrolling. Learn 5 tactics to stop doomscrolling and reclaim your focus.",
    url: "https://flowstate-deepwork.vercel.app/blog/how-to-stop-doomscrolling-at-your-desk",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Stop Doomscrolling When You Should Be Working",
    description:
      "Endless feeds are engineered to keep you scrolling. Learn 5 tactics to stop doomscrolling and reclaim your focus.",
  },
};

export default function StopDoomscrollingAtDeskPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Stop Doomscrolling When You Should Be Working",
    description:
      "Endless feeds are engineered to keep you scrolling. Learn 5 tactics to stop doomscrolling and reclaim your focus.",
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
        "https://flowstate-deepwork.vercel.app/blog/how-to-stop-doomscrolling-at-your-desk",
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
                <ShieldAlert className="w-3.5 h-3.5" />
                Deep Work &amp; Anti-Scrolling
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">5 Practical Desk Tactics</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              How to Stop Doomscrolling When You Should Be Working
            </h1>

            <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 sm:p-7 backdrop-blur-sm text-slate-300 leading-relaxed text-base sm:text-lg space-y-4">
              <p>
                You sit down at your desk with a clear deadline, open a new browser tab to look up one detail, and forty-five minutes later you are deep in bad news, comment wars, or short-form clips. Doomscrolling while working does not happen because you lack ambition—it happens when cognitive friction meets an infinite feed.
              </p>
              <p>
                Below is why endless feeds trap your brain at the desk and five concrete tactics to break the cycle immediately.
              </p>
            </div>
          </div>

          {/* Section 1: Why Feeds are Engineered to be Endless */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <InfinityIcon className="w-6 h-6 text-amber-400 shrink-0" />
                Why Feeds are Engineered to be Endless
              </h2>
            </div>

            {/* Bold 40-60 word summary */}
            <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-4 text-amber-100 text-sm leading-relaxed">
              <p>
                <strong>
                  Infinite scroll removes every natural stopping cue that used to tell your brain a session was over. Combined with variable-ratio algorithmic rewards and autoplay clips, social feeds hijack threat-and-novelty circuits whenever work feels uncomfortable, turning a thirty-second mental break at your desk into an hour-long trance.
                </strong>
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm space-y-3">
                <h3 className="text-lg font-bold text-white">
                  1. Zero Stopping Cues (Bottomless Bowl Effect)
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Print articles had a final page; old websites had a &ldquo;Next Page&rdquo; button. Infinite scroll erases that friction. Without a visual boundary, your brain never receives the micro-pause required to ask, &ldquo;Should I get back to work now?&rdquo;
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm space-y-3">
                <h3 className="text-lg font-bold text-white">
                  2. Variable Rewards + Stress Avoidance
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Every swipe is a slot-machine pull: outrage, novelty, or a tiny dopamine hit. When a work task feels ambiguous or difficult, your nervous system instinctively reaches for that predictable escape hatch.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: 5 Tactics to Stop Doomscrolling */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Layers className="w-6 h-6 text-emerald-400 shrink-0" />
                5 Tactics to Stop Doomscrolling
              </h2>
            </div>

            {/* Bold 40-60 word summary */}
            <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-4 text-emerald-100 text-sm leading-relaxed">
              <p>
                <strong>
                  Beating doomscrolling at your desk requires changing your browser environment rather than relying on depleted willpower. By combining physical phone separation, hard route-level website blocking, allowlist-only work sprints, deliberate micro-breaks, and a clear five-minute entry task, you interrupt automatic tab-switching before the endless feed loop starts.
                </strong>
              </p>
            </div>

            <div className="grid gap-4">
              <div className="bg-slate-900/50 border border-white/10 rounded-xl p-5 space-y-2">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                  1. Put Hard Blocks on Feed Routes (Not Just Willpower)
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Do not trust yourself to &ldquo;just close the tab.&rdquo; Use FlowState Blocker to intercept infinite-scroll routes like <code>youtube.com/shorts</code>, Instagram Reels, X, and Reddit during active work sprints while keeping docs and tutorials open.
                </p>
              </div>

              <div className="bg-slate-900/50 border border-white/10 rounded-xl p-5 space-y-2">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  2. Switch to Allowlist Mode for Deep Work Blocks
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  If you find yourself opening news sites or niche forums when social media is blocked, flip into an allowlist website blocker. Permit only the 2–4 tabs required for your deliverable until the timer hits zero.
                </p>
              </div>

              <div className="bg-slate-900/50 border border-white/10 rounded-xl p-5 space-y-2">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
                  3. Add 10 Feet of Physical Friction to Your Phone
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Keeping your phone face-up beside your keyboard guarantees unconscious micro-checks during every 3-second page load. Charge it across the room or in a bag so reaching it requires standing up.
                </p>
              </div>

              <div className="bg-slate-900/50 border border-white/10 rounded-xl p-5 space-y-2">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Timer className="w-4 h-4 text-emerald-400 shrink-0" />
                  4. Replace Feed Breaks with Analog Micro-Breaks
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Scrolling between Pomodoro sprints floods your working memory with fragmented context. Stand up, stretch, refill your water, or look out a window for five minutes so your brain actually recovers.
                </p>
              </div>

              <div className="bg-slate-900/50 border border-white/10 rounded-xl p-5 space-y-2">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-400 shrink-0" />
                  5. Shrink Your Next Step to 5 Ugly Minutes
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Doomscrolling spikes right before intimidating tasks. Write one tiny, concrete starter action—like &ldquo;open the file and write three rough bullet points&rdquo;—and commit to just five minutes before deciding whether to stop.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: A Reality Check from FlowState's AI Coach */}
          <section className="bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-indigo-950/30 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 backdrop-blur-sm space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider">
              <Bot className="w-4 h-4" />
              <span>Real-Time Accountability</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              A Reality Check from FlowState&apos;s AI Coach
            </h2>

            {/* Bold 40-60 word summary */}
            <div className="bg-indigo-950/40 border border-indigo-500/30 rounded-xl p-4 text-indigo-100 text-sm leading-relaxed">
              <p>
                <strong>
                  Doomscrolling at your desk is rarely about laziness; it is usually emotional avoidance triggered by an unclear or overwhelming task. FlowState&apos;s AI accountability coach catches that avoidance loop in real time, calls out the distraction honestly, and breaks your next step into a tiny action.
                </strong>
              </p>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Here is what an actual check-in looks like when you tell FlowState&apos;s AI Coach that you have been stuck doomscrolling instead of starting your report:
            </p>

            {/* Sample AI Coach Response Card */}
            <div className="bg-slate-950/80 border border-white/10 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-emerald-400">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-emerald-400" />
                </div>
                <span>FlowState AI Discipline Coach — Sample Response</span>
              </div>

              <div className="space-y-3 text-sm text-slate-200 leading-relaxed border-l-2 border-emerald-500/40 pl-4">
                <p>
                  &ldquo;You&apos;re not scrolling because the news feed is interesting—you&apos;re scrolling because staring at a blank Q4 report feels uncomfortable. Every extra minute on that feed makes starting feel heavier.&rdquo;
                </p>
                <p>
                  &ldquo;Here&apos;s the reset: close the feed tab right now, turn on FlowState Blocker for a 25-minute sprint, and do <strong>only</strong> this for the next 4 minutes: write 3 messy bullet points for Section 1. Don&apos;t edit, don&apos;t format—just break the seal. Ready to start the timer?&rdquo;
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
                <span>Stop Endless Scrolling Today</span>
              </div>

              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Reclaim Your Desk Focus with FlowState
              </p>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Combine hard feed blocking, a Pomodoro deep work timer, and an AI accountability coach in one 100% free workspace.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>Start Focus Session Free</span>
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span>Explore FlowState Blocker</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES.filter(
              (article) =>
                article.href !== "/blog/how-to-stop-doomscrolling-at-your-desk"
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
