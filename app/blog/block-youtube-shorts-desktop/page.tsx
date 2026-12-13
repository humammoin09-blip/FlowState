import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Layers,
  Lock,
  Monitor,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import AnswerBox from "@/components/seo/AnswerBox";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import StepList, { type StepItem } from "@/components/seo/StepList";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL =
  "https://flowstate-deepwork.vercel.app/blog/block-youtube-shorts-desktop";
const PAGE_TITLE = "How to Block YouTube Shorts on Desktop (Chrome & Edge)";
const PAGE_DESCRIPTION =
  "YouTube's Shorts disable feature only works on mobile. Here's how to block Shorts on your desktop browser using an extension, and keep lecture videos accessible.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "block youtube shorts desktop",
    "block youtube shorts chrome",
    "youtube shorts blocker desktop",
    "remove youtube shorts desktop",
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

const SETUP_STEPS: StepItem[] = [
  {
    name: "Install FlowState on Chrome or Microsoft Edge",
    text: "Add the FlowState browser extension to Chrome or Edge (it also installs cleanly on Brave) and pin it to your toolbar so you can see when blocking is active.",
  },
  {
    name: "Enable Allowlist Mode in your Focus Blueprint",
    text: "Open FlowState, add your Most Important Tasks (MITs), and allow standard youtube.com watch pages for your classes while keeping youtube.com/shorts/* blocked.",
  },
  {
    name: "Start a focus session to lock down Shorts",
    text: "Start a 25-minute Pomodoro or 50-minute deep work sprint. Any attempt to open a /shorts/ URL is intercepted immediately by FlowState's lockdown screen.",
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Does it work on Brave?",
    answer:
      "Yes. Brave is built on Chromium and supports Chrome extensions. You can install FlowState in Brave, Google Chrome, or Microsoft Edge and use the exact same YouTube Shorts blocking and allowlist rules.",
  },
  {
    question: "Can I still search YouTube?",
    answer:
      "Yes. With FlowState's path-level allowlist rules, you can permit YouTube search and standard youtube.com/watch?v=... lecture videos while blocking youtube.com/shorts/* and distracting social feeds during your study or work sessions.",
  },
];

export default function BlockYouTubeShortsDesktopPage() {
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    datePublished: "2026-12-13T00:00:00Z",
    dateModified: "2026-12-13T00:00:00Z",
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

  return (
    <div className="min-h-screen bg-zinc-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* BlogPosting Schema */}
      <JsonLd data={blogPostingSchema} />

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
            <span>Back to App</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <article className="space-y-12">
          {/* Hero & AnswerBox */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <BookOpen className="w-3.5 h-3.5" />
                Desktop Blocker Guide
              </span>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                4 min read
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
              {PAGE_TITLE}
            </h1>

            <AnswerBox>
              YouTube&apos;s native Shorts disable feature only works on the mobile app. To block Shorts on desktop, you need a browser extension. FlowState blocks YouTube Shorts while allowing lecture videos, and it works on Chrome, Edge, and Brave.
            </AnswerBox>
          </div>

          {/* H2: Why YouTube's mobile feature doesn't work on desktop */}
          <section className="space-y-5">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Monitor className="w-6 h-6 text-indigo-400 shrink-0" />
                <span>Why YouTube&apos;s mobile feature doesn&apos;t work on desktop</span>
              </h2>
            </div>

            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg">
              <p>
                YouTube&apos;s built-in Shorts Feed Limit (where you can set daily Shorts screen time to 0 minutes) is exclusive to the iOS and Android mobile apps. It does not sync to{" "}
                <code className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 text-sm">
                  youtube.com
                </code>{" "}
                on desktop browsers.
              </p>
              <p>
                When you study or work on a laptop in Chrome or Microsoft Edge, the Shorts sidebar link, homepage shelves, and{" "}
                <code className="px-1.5 py-0.5 rounded bg-slate-800 text-rose-300 text-sm">
                  youtube.com/shorts/*
                </code>{" "}
                URLs remain completely active—making it easy to lose an hour right in the middle of a research or lecture session.
              </p>
            </div>
          </section>

          {/* H2: 3 ways to block Shorts on desktop */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                3 ways to block Shorts on desktop
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-slate-300" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  1. UI-Hiding Extensions
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Extensions that hide Shorts shelves with CSS can tidy up your homepage, but they are usually easy to toggle off and don&apos;t tie into a study timer.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  2. Allowlist Blockers
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Allowlist blockers block everything by default and only let approved domains through, stopping you from hopping from YouTube to Reddit or Instagram.
                </p>
              </div>

              <div className="bg-slate-900/40 border border-emerald-500/30 rounded-2xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  3. FlowState (Timer + Blocker)
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  FlowState combines a Pomodoro study timer, AI accountability coach, and path-level allowlist blocking—stopping Shorts while keeping lectures open.
                </p>
              </div>
            </div>
          </section>

          {/* H2: How to set up FlowState Blocker */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                How to set up FlowState Blocker
              </h2>
            </div>

            <StepList steps={SETUP_STEPS} />
          </section>

          {/* H2: Block Shorts but keep lectures */}
          <section className="space-y-5">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Block Shorts but keep lectures
              </h2>
            </div>

            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg">
              <p>
                Students and developers rely on YouTube for recorded classes, lab demos, and technical tutorials. Blocking the entire{" "}
                <code className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 text-sm">
                  youtube.com
                </code>{" "}
                domain breaks your workflow.
              </p>
              <p>
                FlowState&apos;s <strong className="text-white">path blocking</strong> lets you keep{" "}
                <code className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 text-sm">
                  youtube.com/watch?v=...
                </code>{" "}
                lecture URLs accessible while automatically blocking{" "}
                <code className="px-1.5 py-0.5 rounded bg-slate-800 text-rose-300 text-sm">
                  youtube.com/shorts/*
                </code>{" "}
                and unapproved distraction sites for the duration of your focus session.
              </p>
            </div>
          </section>

          {/* H2: FAQ */}
          <FaqSection items={FAQ_ITEMS} heading="FAQ" />

          {/* CTA Section */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-8 sm:p-10">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Chrome, Edge &amp; Brave • 100% Free</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Stop Losing Study Hours to Desktop Shorts
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Launch FlowState&apos;s free study timer and website blocker to lock out YouTube Shorts on desktop while keeping your lectures open.
              </p>

              <div className="pt-2">
                <Link
                  href="/?launch=1"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>Start Your Focus Session</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES}
            heading="Related Reading"
            subheading="Explore more guides on blocking YouTube Shorts and building deep work habits."
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
