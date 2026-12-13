import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Lock,
  Monitor,
  ShieldCheck,
  Smartphone,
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
  "https://flowstate-deepwork.vercel.app/blog/youtube-shorts-screen-time-0";
const PAGE_TITLE =
  "YouTube Shorts Screen Time 0: How to Disable Shorts Completely (2026)";
const PAGE_DESCRIPTION =
  "YouTube now lets you set Shorts screen time to 0 on mobile. But what about desktop? Here's how to block Shorts everywhere, including Chrome and Edge.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "youtube shorts screen time 0",
    "disable youtube shorts",
    "turn off youtube shorts",
    "youtube shorts blocker desktop",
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

const MOBILE_STEPS: StepItem[] = [
  {
    name: "Open the YouTube app on iOS or Android",
    text: "Make sure your YouTube mobile app is updated to the latest 2026 release, then tap your profile avatar in the bottom-right corner.",
  },
  {
    name: "Go to Settings > Time Management",
    text: "Tap the gear icon in the top-right corner to open Settings, then select Time Management (or Time Watched) from the menu.",
  },
  {
    name: "Set Shorts Feed Limit to 0 minutes",
    text: "Tap Shorts Feed Limit and choose 0 minutes. Once saved, the Shorts feed stops loading infinite vertical clips on your phone.",
  },
];

const DESKTOP_STEPS: StepItem[] = [
  {
    name: "Install the FlowState browser extension",
    text: "Add FlowState to Google Chrome or Microsoft Edge. Keep the extension pinned to your toolbar so you can see when your blocker is active.",
  },
  {
    name: "Set your Focus Blueprint and Allowlist",
    text: "Open FlowState, add your Most Important Tasks (MITs), and enable Allowlist Mode so only approved study sites and lecture URLs are permitted.",
  },
  {
    name: "Start a study or deep work session",
    text: "Launch a 25-minute Pomodoro or 50-minute deep work sprint. Any attempt to open youtube.com/shorts/* or distracting feeds is immediately intercepted by FlowState's lockdown screen.",
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Does this work on Brave?",
    answer:
      "Yes. Because Brave is built on Chromium, it supports Chrome Web Store extensions including FlowState. You can install the FlowState extension in Brave, Chrome, or Microsoft Edge and enforce the same YouTube Shorts and website blocking rules during your focus sessions.",
  },
  {
    question: "Can I still watch lectures?",
    answer:
      "Yes. With FlowState's path-level allowlist blocking, you can permit standard youtube.com/watch?v=... lecture videos and course playlists while blocking youtube.com/shorts/* and distracting social feeds. You keep the educational content you need for class without falling into Shorts rabbit holes.",
  },
];

export default function YouTubeShortsScreenTime0Page() {
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    datePublished: "2026-04-15T00:00:00Z",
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
                2026 Focus Guide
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
              To disable YouTube Shorts on mobile, go to Settings &gt; Time Management &gt; Shorts Feed Limit and set it to 0 minutes. However, this only works on mobile. To block Shorts on desktop (Chrome/Edge), you need a browser extension like FlowState.
            </AnswerBox>
          </div>

          {/* H2: YouTube's new Shorts disable feature (mobile only) */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Smartphone className="w-6 h-6 text-emerald-400 shrink-0" />
                <span>YouTube&apos;s new Shorts disable feature (mobile only)</span>
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              In April 2026, YouTube rolled out a long-requested{" "}
              <strong className="text-white">Shorts Feed Limit</strong> setting inside its mobile app. By setting the daily Shorts screen time limit to{" "}
              <strong className="text-white">0 minutes</strong>, you can finally turn off the endless Shorts feed on your phone without deleting the YouTube app.
            </p>

            <StepList steps={MOBILE_STEPS} />
          </section>

          {/* H2: Why this doesn't work on desktop */}
          <section className="space-y-5">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Monitor className="w-6 h-6 text-indigo-400 shrink-0" />
                <span>Why this doesn&apos;t work on desktop</span>
              </h2>
            </div>

            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg">
              <p>
                YouTube&apos;s Shorts screen time 0 setting is strictly a{" "}
                <strong className="text-white">mobile-only limitation</strong>. Even after you set your mobile limit to 0 minutes, opening YouTube on Chrome, Microsoft Edge, or any desktop browser still shows the Shorts tab in the sidebar, Shorts shelves on your homepage, and playable{" "}
                <code className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 text-sm">
                  youtube.com/shorts/*
                </code>{" "}
                URLs.
              </p>
              <p>
                For students and knowledge workers, desktop is where the real damage happens—you open YouTube to watch a recorded lecture or coding tutorial, click one vertical video in the sidebar, and lose 45 minutes of your study block.
              </p>
            </div>
          </section>

          {/* H2: How to block Shorts on desktop (Chrome/Edge) */}
          <section className="space-y-6">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Lock className="w-6 h-6 text-emerald-400 shrink-0" />
                <span>How to block Shorts on desktop (Chrome/Edge)</span>
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              To close the desktop loophole, pair your focus timer with the FlowState browser extension. Instead of relying on willpower or hiding UI buttons you can toggle back on in two clicks, FlowState actively blocks Shorts URLs during your study sessions.
            </p>

            <StepList steps={DESKTOP_STEPS} />
          </section>

          {/* H2: Block Shorts but keep lectures */}
          <section className="space-y-5">
            <div className="border-b border-white/[0.06] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
                <span>Block Shorts but keep lectures</span>
              </h2>
            </div>

            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg">
              <p>
                Blocking all of{" "}
                <code className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 text-sm">
                  youtube.com
                </code>{" "}
                isn&apos;t realistic when your university lectures, lab walkthroughs, and exam review playlists live on YouTube.
              </p>
              <p>
                FlowState uses{" "}
                <strong className="text-white">path-level allowlist blocking</strong>: you can keep standard{" "}
                <code className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 text-sm">
                  youtube.com/watch?v=...
                </code>{" "}
                lecture videos accessible while blocking{" "}
                <code className="px-1.5 py-0.5 rounded bg-slate-800 text-rose-300 text-sm">
                  youtube.com/shorts/*
                </code>{" "}
                and other distracting sites. You get zero Shorts distractions without losing access to class materials.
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
                <span>Desktop Shorts Blocker + Study Timer • 100% Free</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Block YouTube Shorts on Desktop Today
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Combine YouTube&apos;s mobile Shorts limit with FlowState&apos;s desktop blocker, Pomodoro timer, and AI accountability coach. Free to launch in seconds.
              </p>

              <div className="pt-2">
                <Link
                  href="/?launch=1"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>Launch FlowState Free</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES}
            heading="Related Reading"
            subheading="More guides on blocking YouTube Shorts, allowlist mode, and deep work."
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
