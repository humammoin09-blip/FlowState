import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  EyeOff,
  HelpCircle,
  ShieldCheck,
  Sliders,
  Sparkles,
  XCircle,
  Zap,
} from "lucide-react";
import AnswerBox from "@/components/seo/AnswerBox";
import JsonLd from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL =
  "https://flowstate-deepwork.vercel.app/blog/block-youtube-shorts-without-blocking-lectures";
const PAGE_TITLE = "Block YouTube Shorts Without Blocking Lecture Videos";
const PAGE_DESCRIPTION =
  "Want lectures on YouTube without Shorts pulling you in? Three ways to block Shorts and keep your study videos, with setup steps for Chrome and Edge.";

const ANSWER_TEXT =
  "The best way to block Shorts while keeping lectures is to use a tool with an allowlist and path-blocking. This blocks specific URLs like youtube.com/shorts/* while allowing youtube.com/watch?v=.... FlowState's browser extension does this automatically during focus sessions.";

const HOW_TO_NAME = "Setup steps for Chrome and Edge";
const HOW_TO_DESCRIPTION =
  "Follow these three steps to block YouTube Shorts while keeping your lecture videos accessible in Chrome and Edge.";

const SETUP_STEPS = [
  {
    name: "Install the FlowState extension and open your study session",
    text: "Add the FlowState browser extension in Chrome or Edge, then launch a focus sprint from the FlowState dashboard so path-level blocking is active while you study.",
  },
  {
    name: "Enable Allowlist Mode with YouTube watch paths",
    text: "Keep youtube.com/watch?v=... allowed for your recorded lectures and playlists while keeping youtube.com/shorts/* blocked at the URL path level.",
  },
  {
    name: "Start your timer and study distraction-free",
    text: "Start your study timer to lock in the session. Any attempt to open a Shorts URL is blocked immediately while your lecture videos continue playing without interruption.",
  },
];

const FAQS = [
  {
    question: "Can I allow one channel?",
    answer:
      "You can keep individual lecture videos and playlists open via youtube.com/watch?v=... URLs or bookmark your professor's channel watch links while keeping all youtube.com/shorts/* paths blocked during your focus session.",
  },
  {
    question: "Does it work on mobile?",
    answer:
      "FlowState's path-blocking extension works on desktop Chromium browsers including Chrome and Edge. On mobile, you can pair a desktop focus session with YouTube's built-in Shorts shelf hiding or watch lectures through a mobile browser rather than the YouTube app.",
  },
  {
    question: "Is it free?",
    answer:
      "Yes. FlowState's core study timer, focus sessions, and distraction-blocking extension are free to use for students without a paywall.",
  },
  {
    question: "Does it block other sites?",
    answer:
      "Yes. Beyond blocking YouTube Shorts, FlowState can block distracting domains like Instagram Reels, TikTok, and Reddit during active focus sessions, or restrict your browser strictly to your study allowlist.",
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "block youtube shorts but allow lectures",
    "block youtube shorts without blocking youtube",
    "youtube shorts blocker for students",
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

export default function BlockYouTubeShortsWithoutBlockingLecturesPage() {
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

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: HOW_TO_NAME,
    description: HOW_TO_DESCRIPTION,
    step: SETUP_STEPS.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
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
      <JsonLd data={howToSchema} />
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
                Student Focus Guide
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

          {/* Section 1: Why blocking all of YouTube fails */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Why blocking all of YouTube fails
            </h2>
            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 space-y-4 text-slate-300 leading-relaxed">
              <p>
                Most traditional website blockers give you a blunt choice: block{" "}
                <code className="text-emerald-300 bg-zinc-900 px-1.5 py-0.5 rounded text-sm">
                  youtube.com
                </code>{" "}
                completely, or leave it wide open. For students, that all-or-nothing rule breaks
                down on day one.
              </p>
              <p>
                University lectures, organic chemistry walkthroughs, coding tutorials, and recorded
                seminars live on YouTube. The moment you need a 20-minute explanation for an
                assignment, you have to pause your blocker—and the second YouTube loads, the Shorts
                shelf and algorithmic sidebar are waiting to derail your{" "}
                <Link
                  href="/study-timer"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
                >
                  study timer session
                </Link>
                .
              </p>
            </div>
          </section>

          {/* Section 2: Three methods to block Shorts (with honest trade-offs) */}
          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Three methods to block Shorts (with honest trade-offs)
            </h2>

            <div className="grid gap-4">
              {/* Method 1 */}
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Sliders className="w-5 h-5 text-amber-400 shrink-0" />
                    <h3 className="text-lg font-semibold text-white">
                      1. Native YouTube settings
                    </h3>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    Limited
                  </span>
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  You can click &ldquo;Not interested&rdquo; or dismiss the Shorts shelf on the
                  YouTube homepage, which temporarily hides it for 30 days. However, it does not
                  block direct{" "}
                  <code className="text-slate-200 bg-zinc-900 px-1.5 py-0.5 rounded text-xs">
                    /shorts/
                  </code>{" "}
                  links, search results, or channel Shorts tabs—and the shelf returns automatically.
                </p>
              </div>

              {/* Method 2 */}
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <EyeOff className="w-5 h-5 text-sky-400 shrink-0" />
                    <h3 className="text-lg font-semibold text-white">
                      2. Shorts-hiding extensions like Unhook
                    </h3>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20">
                    Hides UI Only
                  </span>
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  UI-hiding extensions remove the Shorts button and feed elements from YouTube&apos;s
                  page layout. That helps reduce visual temptation, but it only hides the UI—it
                  doesn&apos;t enforce a real block, can be toggled off in two clicks, and leaves
                  other distracting sites untouched. See our full{" "}
                  <Link
                    href="/vs/unhook"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
                  >
                    FlowState vs Unhook comparison
                  </Link>{" "}
                  for a deeper breakdown.
                </p>
              </div>

              {/* Method 3 */}
              <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                    <h3 className="text-lg font-semibold text-white">
                      3. Allowlist mode with FlowState
                    </h3>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Path Blocking
                  </span>
                </div>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  FlowState uses URL path blocking inside your browser extension during focus
                  sessions. It explicitly allows{" "}
                  <code className="text-emerald-300 bg-zinc-900 px-1.5 py-0.5 rounded text-xs">
                    youtube.com/watch?v=...
                  </code>{" "}
                  lecture videos while hard-blocking{" "}
                  <code className="text-rose-300 bg-zinc-900 px-1.5 py-0.5 rounded text-xs">
                    youtube.com/shorts/*
                  </code>{" "}
                  and other distracting feeds.
                </p>
                <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Lectures stay playable
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 text-rose-400" />
                    Shorts URLs blocked at network/route level
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Direct Question H2 */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Can I block YouTube Shorts without blocking the lecture videos I need for class?
            </h2>
            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 space-y-3 text-slate-300 leading-relaxed">
              <p className="text-white font-medium">
                Yes—using Path Blocking.
              </p>
              <p>
                Every YouTube lecture lives on a standard{" "}
                <code className="text-emerald-300 bg-zinc-900 px-1.5 py-0.5 rounded text-sm">
                  /watch?v=
                </code>{" "}
                path, while every YouTube Short lives under{" "}
                <code className="text-rose-300 bg-zinc-900 px-1.5 py-0.5 rounded text-sm">
                  /shorts/
                </code>
                . Because those two formats use different URL paths, a path-aware blocker can
                intercept and block Shorts requests without touching your class playlists or
                recorded lectures.
              </p>
            </div>
          </section>

          {/* Section 4: Setup steps for Chrome and Edge */}
          <section className="space-y-5">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                {HOW_TO_NAME}
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">{HOW_TO_DESCRIPTION}</p>
            </div>

            <ol className="space-y-4">
              {SETUP_STEPS.map((step, index) => (
                <li
                  key={step.name}
                  className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 flex gap-4 items-start"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold text-sm flex items-center justify-center shrink-0">
                    {index + 1}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {step.name}
                    </h3>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Primary CTA */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500/10 via-zinc-900/80 to-indigo-500/10 border border-emerald-500/20 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Ready to try it?
                </div>
                <p className="text-lg font-semibold text-white">
                  Block Shorts and lock in your next lecture session
                </p>
                <p className="text-sm text-slate-400">
                  Launch FlowState&apos;s focus timer with path-level Shorts blocking in seconds.
                </p>
              </div>
              <Link
                href="/?launch=1"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition shrink-0"
              >
                <span>Start Focus Session</span>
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
