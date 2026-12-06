import type { Metadata } from "next";
import Link from "next/link";
import {
  Zap,
  ArrowLeft,
  Clock,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Bot,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Brain,
  Timer,
} from "lucide-react";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

export const metadata: Metadata = {
  title: "Why ADHD Brains Need a Different Timer (Time Blindness Explained)",
  description:
    "Standard timers don't work for ADHD. Learn how time blindness affects focus and why an AI accountability coach + hard blocker is the solution.",
  keywords: ["adhd focus timer", "time blindness timer", "adhd productivity"],
  alternates: {
    canonical:
      "https://flowstate-deepwork.vercel.app/blog/why-adhd-brains-need-different-timer",
  },
  openGraph: {
    title: "Why ADHD Brains Need a Different Timer (Time Blindness Explained)",
    description:
      "Standard timers don't work for ADHD. Learn how time blindness affects focus and why an AI accountability coach + hard blocker is the solution.",
    url: "https://flowstate-deepwork.vercel.app/blog/why-adhd-brains-need-different-timer",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Why ADHD Brains Need a Different Timer (Time Blindness Explained)",
    description:
      "Standard timers don't work for ADHD. Learn how time blindness affects focus and why an AI accountability coach + hard blocker is the solution.",
  },
};

export default function WhyAdhdBrainsNeedDifferentTimerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Why ADHD Brains Need a Different Timer (Time Blindness Explained)",
    description:
      "Standard timers don't work for ADHD. Learn how time blindness affects focus and why an AI accountability coach + hard blocker is the solution.",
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
    datePublished: "2026-12-06T00:00:00Z",
    dateModified: "2026-12-06T00:00:00Z",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        "https://flowstate-deepwork.vercel.app/blog/why-adhd-brains-need-different-timer",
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
                <Brain className="w-3.5 h-3.5" />
                ADHD Focus &amp; Neuroscience
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">Time Blindness Explained</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Why ADHD Brains Need a Different Timer
            </h1>

            <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 sm:p-7 backdrop-blur-sm text-slate-300 leading-relaxed text-base sm:text-lg space-y-4">
              <p>
                If you have ever set a 25-minute timer, glanced away for &ldquo;just one second,&rdquo; and looked up two hours later with three unfinished tabs open, you are not lazy—you are using a tool built for neurotypical time perception.
              </p>
              <p>
                Traditional countdown clocks assume your brain can feel time passing and resist distractions on command. For ADHD brains navigating <strong>time blindness</strong> and <strong>executive dysfunction</strong>, a passive timer is not enough. You need external structure, an AI accountability coach, and a hard distraction blocker.
              </p>
            </div>
          </div>

          {/* Section 1: Time Blindness & Executive Dysfunction */}
          <section className="space-y-5">
            <div className="flex items-center gap-2.5 text-emerald-400">
              <Clock className="w-5 h-5" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                What Is Time Blindness and Executive Dysfunction?
              </h2>
            </div>

            <p className="text-slate-100 font-bold text-base sm:text-lg leading-relaxed bg-slate-900/60 border border-emerald-500/20 rounded-xl p-5">
              Time blindness is a neurological difficulty with perceiving, estimating, and tracking the passage of time, closely tied to executive dysfunction. For an ADHD brain, minutes can feel invisible until a deadline triggers panic, making standard countdown clocks ineffective without external structure, visual cues, and immediate accountability.
            </p>

            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                Neurotypical brains rely on an internal sense of time—sometimes called the &ldquo;mind&apos;s clock&rdquo;—to gauge how long a task will take and when to shift gears. In ADHD, prefrontal cortex differences disrupt this internal clock. Everything tends to fall into just two mental buckets: <strong>Now</strong> and <strong>Not Now</strong>.
              </p>
              <p>
                Meanwhile, <strong>executive dysfunction</strong> makes task initiation, working memory, and impulse inhibition significantly harder. Even when you know a project matters, your brain struggles to bridge the gap between intention and action—especially when the reward is hours or days away while social media offers instant dopamine.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Under-Estimation Trap</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Quick tasks expand silently. Checking one message or tweaking a slide feels like two minutes, but forty minutes vanish without an external anchor.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
                  <Brain className="w-4 h-4" />
                  <span>Initiation Friction</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Without a clear first step, executive dysfunction turns a simple assignment into a wall of overwhelm, triggering avoidance before the timer even starts.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Why Standard Timers Fail */}
          <section className="space-y-5">
            <div className="flex items-center gap-2.5 text-amber-400">
              <Timer className="w-5 h-5" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Why Standard Pomodoro Timers Fail ADHD Brains
              </h2>
            </div>

            <p className="text-slate-100 font-bold text-base sm:text-lg leading-relaxed bg-slate-900/60 border border-amber-500/20 rounded-xl p-5">
              Traditional Pomodoro timers rely entirely on self-regulation and willpower, which breaks down when executive dysfunction or hyperfocus kicks in. Without a hard website blocker, a 25-minute countdown does nothing to stop impulsive tab-switching, dopamine-seeking rabbit holes, or complete abandonment of the session after a single distraction.
            </p>

            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                A basic kitchen timer or browser Pomodoro extension only does one thing: it counts backward. When you hit a moment of cognitive friction—like a confusing paragraph or a blank document—your ADHD brain instinctively reaches for stimulation. One click opens YouTube, Reddit, or X, and the timer quietly ticks down in the background while you scroll.
              </p>
              <p>
                On the flip side, rigid 25/5 intervals can also shatter <strong>ADHD hyperfocus</strong> right when you finally gain momentum. When a loud alarm forces a break before you are ready, returning to the task feels like climbing the same mountain twice.
              </p>
            </div>
          </section>

          {/* Section 3: Focus Blueprint */}
          <section className="space-y-5">
            <div className="flex items-center gap-2.5 text-indigo-400">
              <Layers className="w-5 h-5" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                How FlowState&apos;s Focus Blueprint Solves Task Paralysis
              </h2>
            </div>

            <p className="text-slate-100 font-bold text-base sm:text-lg leading-relaxed bg-slate-900/60 border border-indigo-500/20 rounded-xl p-5">
              FlowState&apos;s Focus Blueprint removes the friction of starting by turning vague, overwhelming goals into concrete micro-tasks before the timer even begins. By externalizing working memory into a clear step-by-step plan, ADHD brains bypass task paralysis and enter deep work without wasting twenty minutes deciding what to do first.
            </p>

            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                Instead of staring at a blank countdown clock wondering where to start, FlowState&apos;s <strong>Focus Blueprint</strong> prompts you to lock in your exact session target up front. Breaking &ldquo;study biology&rdquo; into &ldquo;read pages 14–18 and summarize 3 key terms&rdquo; gives your prefrontal cortex a concrete runway.
              </p>
              <ul className="space-y-3 pt-1">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Externalized working memory:</strong> Your active goal stays visible alongside the timer so you never lose the thread mid-session.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Flexible session lengths:</strong> Match your energy with short 15–25 minute sprints or longer 50-minute deep work blocks without breaking flow.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Immediate momentum:</strong> A clear micro-target reduces the emotional dread that causes procrastination.
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4: AI Coach + Hard Blocker */}
          <section className="space-y-5">
            <div className="flex items-center gap-2.5 text-emerald-400">
              <Bot className="w-5 h-5" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                AI Accountability Coach + Hard Blocker: The ADHD Focus System
              </h2>
            </div>

            <p className="text-slate-100 font-bold text-base sm:text-lg leading-relaxed bg-slate-900/60 border border-emerald-500/20 rounded-xl p-5">
              Combining an AI accountability coach with a hard distraction blocker addresses both halves of ADHD focus challenges: initiation and protection. The AI coach helps you commit to a realistic session goal and stay grounded, while the hard blocker locks out dopamine traps so your environment enforces focus automatically.
            </p>

            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                Body doubling works for ADHD because external accountability creates gentle urgency. FlowState&apos;s <strong>AI accountability coach</strong> brings that structured check-in directly into your workspace—helping you scope tasks when you feel overwhelmed and nudging you back on track when your attention drifts.
              </p>
              <p>
                Paired with FlowState&apos;s <strong>hard website blocker</strong>, you no longer have to rely on willpower to resist YouTube Shorts, Instagram Reels, or endless news feeds. Once your session starts, distracting sites are locked out until the clock finishes, protecting your focus from impulsive clicks.
              </p>
            </div>
          </section>

          {/* CTA Section */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-8 sm:p-10 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Built for Time Blindness</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Try an ADHD Focus Timer Built for How Your Brain Actually Works
              </h2>

              <p className="text-slate-100 font-bold text-base sm:text-lg leading-relaxed">
                Stop fighting standard countdown clocks that ignore executive dysfunction and time blindness. Switch to a system designed with structured Focus Blueprints, AI accountability coaching, and hard website blocking so you can start faster, protect your attention, and finish what matters without burning out on pure willpower.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/adhd-focus-timer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Sparkles className="w-4 h-4 fill-slate-950" />
                  <span>Explore the ADHD Focus Timer</span>
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span>Start a Session Now</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES.filter(
              (article) =>
                article.href !== "/blog/why-adhd-brains-need-different-timer"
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
