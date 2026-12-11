import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  ChevronRight,
  Clock,
  HelpCircle,
  History,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import AnswerBox from "@/components/seo/AnswerBox";
import JsonLd from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL =
  "https://flowstate-deepwork.vercel.app/blog/website-blocker-you-cant-disable";
const PAGE_TITLE = "Website Blocker You Can't Turn Off: How to Stay Blocked";
const PAGE_DESCRIPTION =
  "Keep switching your blocker off? That's a design problem. Compare friction, session locks and accountability, and see what actually keeps you blocked.";

const ANSWER_TEXT =
  "If you keep disabling your website blocker, you don't have a willpower problem — you have a friction problem. The most effective blockers use session locks, delay tactics, and accountability. FlowState uses a friction-based 'Panic Button' that requires holding for 5 seconds to quit, preventing impulsive bypassing.";

const FRICTION_RANKING = [
  {
    tier: "No Friction",
    mechanism: "Just an on/off toggle in the extension popup",
    verdict: "Fails",
    detail:
      "Takes less than one second of muscle memory to pause. Your impulsive brain turns it off before your rational brain even notices.",
  },
  {
    tier: "Medium Friction",
    mechanism: "Requires typing a password or random string to disable",
    verdict: "Moderate",
    detail:
      "Slows down casual clicks, though password managers or saved notes often let you bypass it in a few seconds.",
  },
  {
    tier: "High Friction",
    mechanism: "FlowState's 5-second Panic Button hold + AI reality check",
    verdict: "Strongest",
    detail:
      "Forces a deliberate 5-second hold, triggers an AI accountability check, and records broken sessions on your consistency ledger.",
  },
];

const FAQS = [
  {
    question: "Can I uninstall the extension?",
    answer:
      "Yes, because any Chrome or Edge extension can technically be removed from browser settings. However, ending a focus session early or abandoning it logs the streak break on your FlowState ledger, creating real accountability.",
  },
  {
    question: "What is the Panic Button?",
    answer:
      "The Panic Button is FlowState's friction-based exit control. Instead of a single-click cancel button, you have to press and hold for 5 full seconds to bypass your active session, giving your impulse time to pass.",
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "website blocker you can't disable",
    "stop bypassing website blocker",
    "unbreakable website blocker chrome",
    "friction based blocker",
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

export default function WebsiteBlockerYouCantDisablePage() {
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
            <span>Launch Focus Session</span>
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
                Focus Psychology &amp; Friction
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

          {/* Section 1: Why people bypass blockers */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Why people bypass blockers
            </h2>
            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 space-y-4 text-slate-300 leading-relaxed">
              <p>
                When you hit a hard problem or feel a spike of boredom, your brain looks for an
                immediate dopamine hit. If your blocker sits in the browser toolbar with a simple
                on/off toggle, bypassing it takes two clicks and less than a second—faster than your
                executive function can intervene.
              </p>
              <p>
                That is why pairing an{" "}
                <Link
                  href="/allowlist-website-blocker"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
                >
                  allowlist website blocker
                </Link>{" "}
                with deliberate friction matters more than raw willpower. If you want to compare
                system-level locks against browser friction, see our{" "}
                <Link
                  href="/vs/cold-turkey"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
                >
                  FlowState vs Cold Turkey breakdown
                </Link>
                .
              </p>
            </div>
          </section>

          {/* Section 2: Methods to stop bypassing, ranked by strength */}
          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Methods to stop bypassing, ranked by strength
            </h2>

            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-slate-900/40">
              <table className="w-full text-left border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-zinc-900/70 text-slate-200">
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Friction Level</th>
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">How It Works</th>
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Effectiveness</th>
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Why</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-slate-300">
                  {FRICTION_RANKING.map((row) => (
                    <tr key={row.tier} className="align-top hover:bg-white/[0.02] transition">
                      <td className="py-4 px-4 sm:px-5 font-semibold text-white whitespace-nowrap">
                        {row.tier}
                      </td>
                      <td className="py-4 px-4 sm:px-5">{row.mechanism}</td>
                      <td className="py-4 px-4 sm:px-5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            row.verdict === "Fails"
                              ? "bg-rose-500/10 text-rose-300 border border-rose-500/20"
                              : row.verdict === "Moderate"
                              ? "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                              : "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                          }`}
                        >
                          {row.verdict}
                        </span>
                      </td>
                      <td className="py-4 px-4 sm:px-5 text-slate-400">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: How FlowState handles bypassing */}
          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              How FlowState handles bypassing
            </h2>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-2.5">
                <div className="w-9 h-9 rounded-lg bg-rose-500/15 border border-rose-500/30 flex items-center justify-center">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                </div>
                <h3 className="text-base font-semibold text-white">5-Second Panic Button</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  You cannot quit a focus session with an accidental click. You must press and hold
                  the Panic Button for 5 full seconds—long enough for the urge to scroll to fade.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-2.5">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-indigo-400" />
                </div>
                <h3 className="text-base font-semibold text-white">AI Coach Intervention</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  When you try to bail early, FlowState&apos;s AI Coach steps in with a quick
                  reality check about your remaining time and the task you committed to finish.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-2.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <History className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="text-base font-semibold text-white">Immutable Ledger</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Missed days and broken streaks are permanently recorded on your consistency
                  heatmap, so quitting mid-session carries visible accountability.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Honest limitations */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Honest limitations
            </h2>
            <div className="bg-amber-950/20 border border-amber-500/20 rounded-2xl p-6 sm:p-7 flex gap-4 items-start">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-2 text-slate-300 leading-relaxed">
                <p className="text-white font-medium">
                  No browser extension is 100% unbreakable.
                </p>
                <p>
                  By browser security design, you always retain the ability to open Chrome or Edge
                  extensions settings and uninstall an extension. We don&apos;t pretend otherwise—we
                  focus on making impulsive bypassing hard enough that your rational goals win
                  most of the time.
                </p>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500/10 via-zinc-900/80 to-indigo-500/10 border border-emerald-500/20 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Build real friction
                </div>
                <p className="text-lg font-semibold text-white">
                  Lock in your next deep work session with FlowState
                </p>
                <p className="text-sm text-slate-400">
                  Test the 5-second Panic Button, AI Coach intervention, and allowlist blocking for
                  free.
                </p>
              </div>
              <Link
                href="/?launch=1"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition shrink-0"
              >
                <span>Start Locked Session</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Section 5: FAQ */}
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
