import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  List,
  ShieldCheck,
  Zap,
} from "lucide-react";
import AnswerBox from "@/components/seo/AnswerBox";
import ComparisonTable, { type ComparisonRow } from "@/components/seo/ComparisonTable";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import StepList, { type StepItem } from "@/components/seo/StepList";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL =
  "https://flowstate-deepwork.vercel.app/blog/block-youtube-shorts-without-blocking-lectures";
const PAGE_TITLE = "Block YouTube Shorts but Keep Lecture Videos (Chrome/Edge)";
const PAGE_DESCRIPTION =
  "Need YouTube for class but not Shorts? Here's how to block Shorts while keeping your lectures, with 3 methods and setup steps for Chrome and Edge.";
const PAGE_H1 =
  "Can You Block YouTube Shorts Without Blocking the Lecture Videos You Need for Class?";
const SCREENSHOT_URL =
  "https://flowstate-deepwork.vercel.app/screenshots/blocked-page.png";

const TOC_ITEMS = [
  {
    id: "why-blocking-all-of-youtube-backfires",
    label: "Why does blocking all of YouTube backfire for students?",
  },
  {
    id: "three-ways-to-block-shorts-and-keep-lectures",
    label: "What are the 3 ways to block Shorts and keep lecture videos?",
  },
  {
    id: "method-comparison",
    label: "How do the 3 Shorts-blocking methods compare?",
  },
  {
    id: "setup-in-flowstate",
    label: "How do you set up FlowState on Chrome, Edge, and Brave?",
  },
  {
    id: "what-this-wont-do",
    label: "What won't this setup do, and when isn't FlowState the right fit?",
  },
  {
    id: "faq",
    label: "Frequently asked questions",
  },
];

const COMPARISON_COLUMNS = [
  "YouTube's Own Settings",
  "Shorts-Hiding Extensions",
  "FlowState Allowlist Mode",
];

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: "Keeps lectures",
    values: [
      // TODO-VERIFY: Confirm current YouTube homepage/feed controls behavior against Google Support docs.
      "Yes — standard watch pages stay accessible.",
      // TODO-VERIFY: Confirm Unhook / Shorts-hiding extension behavior on watch pages.
      "Yes — watch pages remain playable.",
      "Yes — allows youtube.com/watch?v=... lecture URLs.",
    ],
  },
  {
    label: "Blocks Shorts",
    values: [
      // TODO-VERIFY: Confirm 30-day homepage shelf dismissal & mobile "Not interested" limits in current YouTube docs.
      "Partial — homepage shelf can be hidden for 30 days, but direct /shorts/ links still play.",
      // TODO-VERIFY: Confirm whether Shorts-hiding extensions only hide DOM elements or block /shorts/ URLs.
      "Partial — hides Shorts UI elements on the page, but usually easy to toggle off.",
      "Yes — blocks youtube.com/shorts/* during active focus sessions.",
    ],
  },
  {
    label: "Works during timed sessions",
    values: [
      // TODO-VERIFY: Confirm YouTube has no built-in timed focus session mode.
      "No — not tied to a study timer.",
      // TODO-VERIFY: Confirm whether standalone Shorts-hiding extensions integrate with a Pomodoro/focus timer.
      "No — always-on or manual toggle only.",
      "Yes — enforces blocking across 25m and 50m focus sessions with a 5-second hold Panic Button.",
    ],
  },
  {
    label: "Setup effort",
    values: [
      // TODO-VERIFY: Confirm steps required in YouTube UI to dismiss Shorts shelf.
      "Low — click dismiss on the homepage shelf, repeat when it returns.",
      // TODO-VERIFY: Confirm extension install and per-toggle configuration steps.
      "Low — install extension and toggle Shorts visibility options.",
      "Low — install the Chrome/Edge extension, allow youtube.com, and start a session.",
    ],
  },
];

const SETUP_STEPS: StepItem[] = [
  {
    name: "Install the FlowState browser extension",
    text: "Add the FlowState browser extension in Chrome or Edge (TODO-VERIFY: Brave support is listed on the landing page and should be confirmed in your browser). Keep the extension pinned so you can see when a focus session is active.",
  },
  {
    name: "Allow youtube.com lecture paths in Allowlist Mode",
    text: "Open your Focus Blueprint or blocker settings in FlowState and enable Allowlist Mode. Allow youtube.com watch pages for your class lectures while keeping youtube.com/shorts/* and other distracting feeds blocked.",
  },
  {
    name: "Start a 25m or 50m focus session",
    text: "Choose a 25m or 50m focus mode in FlowState, pick an optional ambient sound (Rain, Lo-Fi, Alpha waves, or Silent), and add your Most Important Tasks (MIT) before starting the timer.",
  },
  {
    name: "Confirm YouTube Shorts are blocked while lectures play",
    text: "Open a recorded lecture on youtube.com/watch?v=... to verify it plays normally, then test a youtube.com/shorts/ link to confirm the FlowState lockdown screen intercepts it. Ending the session early requires holding the Panic Button for 5 seconds.",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "Can you block YouTube Shorts without blocking lecture videos?",
    answer:
      "Yes. Because lecture videos use youtube.com/watch?v=... URLs while Shorts use youtube.com/shorts/..., an allowlist or path-aware blocker like FlowState can block Shorts during focus sessions while keeping your class lectures playable.",
  },
  {
    question: "Does it work on Edge?",
    answer:
      "Yes. FlowState's browser extension supports both Google Chrome and Microsoft Edge, allowing you to run Allowlist Mode and block YouTube Shorts during timed focus sessions on either browser.",
  },
  {
    question: "Does FlowState work on Brave or the YouTube mobile app?",
    answer:
      "Brave is listed as supported on the FlowState landing page (marked TODO-VERIFY until confirmed for your specific Brave version). FlowState's browser extension does not run inside the native YouTube mobile app on iOS or Android.",
  },
  {
    question: "What else does FlowState include besides YouTube Shorts blocking?",
    answer:
      "FlowState is a Deep Work OS that pairs the allowlist browser extension with 25m and 50m focus timers, ambient sounds (Rain, Lo-Fi, Alpha waves, Silent), Most Important Tasks (MIT) tracking, a Gemini-powered AI accountability coach (Reality Check, Tactical, and Stoic tones), a consistency heatmap with an immutable ledger of missed days, and streak tracking.",
  },
  {
    question: "What happens if I need to quit a focus session early?",
    answer:
      "FlowState includes a Panic Button that requires holding for 5 seconds to end an active focus session early, adding intentional friction so you do not disable your blocker on impulse.",
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "can i block youtube shorts without blocking lecture videos",
    "block youtube shorts but allow lectures",
    "block youtube shorts but keep youtube for class",
    "youtube shorts blocker for students chrome",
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
    images: [
      {
        url: SCREENSHOT_URL,
        alt: "FlowState browser extension lockdown screen blocking unapproved sites during a focus session",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [SCREENSHOT_URL],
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
    dateModified: "2026-12-13T00:00:00Z",
    image: SCREENSHOT_URL,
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
        name: "Blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: PAGE_TITLE,
        item: PAGE_URL,
      },
    ],
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to set up FlowState on Chrome, Edge, and Brave to block YouTube Shorts",
    description:
      "Four steps to install FlowState, allow youtube.com lecture videos, start a focus session, and confirm YouTube Shorts are blocked.",
    step: SETUP_STEPS.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "FlowState",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Web, Chrome, Edge",
    url: "https://flowstate-deepwork.vercel.app",
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <JsonLd data={blogPostingSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={howToSchema} />
      <JsonLd data={softwareSchema} />

      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-zinc-950/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-slate-100 hover:text-white transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-emerald-500/40 flex items-center justify-center">
              <Zap className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight">FlowState</span>
              <span className="text-[10px] text-zinc-400">Deep Work OS</span>
            </div>
          </Link>

          <Link
            href="/?launch=1"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-200 hover:text-white bg-zinc-900 border border-white/10 hover:border-emerald-500/40 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Launch Focus Session</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <article className="space-y-10">
          {/* Visible Breadcrumb matching BreadcrumbList schema */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-zinc-400"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
            <span>Blog</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
            <span className="text-zinc-200 truncate">{PAGE_TITLE}</span>
          </nav>

          {/* Article Header & Short Answer */}
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <BookOpen className="w-3.5 h-3.5" />
                Student Focus Guide
              </span>
              <span className="text-zinc-600">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-400">
                <Clock className="w-3.5 h-3.5" />
                6 min read
              </span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400">Last updated: December 2026</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
              {PAGE_H1}
            </h1>

            <AnswerBox label="Short answer">
              <strong>
                Yes. You can block YouTube Shorts while keeping lecture videos accessible by
                using URL path-level blocking or allowlist mode instead of blocking the entire
                youtube.com domain. FlowState, a Deep Work OS with a Pomodoro timer, AI
                accountability coach, and allowlist website blocker, blocks youtube.com/shorts/*
                during timed focus sessions while allowing your class videos.
              </strong>
            </AnswerBox>
          </header>

          {/* Table of Contents */}
          <nav
            aria-label="Table of contents"
            className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <List className="w-4 h-4" />
              <span>On this page</span>
            </div>
            <ol className="space-y-2 text-sm text-zinc-300 list-decimal list-inside">
              {TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="hover:text-emerald-400 transition-colors underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* H2 Section 1: Why blocking all of YouTube backfires */}
          <section
            id="why-blocking-all-of-youtube-backfires"
            className="space-y-4 scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Why does blocking all of YouTube backfire for students?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              Blocking the entire{" "}
              <code className="text-emerald-300 bg-zinc-900 px-1.5 py-0.5 rounded text-sm">
                youtube.com
              </code>{" "}
              domain forces you to turn off your blocker every time you need a recorded lecture,
              lab walkthrough, or coding tutorial. Once you pause the blocker for class, Shorts
              and recommended feeds are immediately unlocked too.
            </p>

            <div className="grid gap-4 pt-2">
              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  Lectures and Shorts live on the same site
                </h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  University professors, exam prep channels, and technical tutorials host full-length
                  lessons on the exact same domain as 60-second vertical Shorts. Traditional
                  domain-level blockers treat{" "}
                  <code className="text-emerald-300 bg-zinc-900 px-1.5 py-0.5 rounded text-xs">
                    youtube.com/watch?v=...
                  </code>{" "}
                  and{" "}
                  <code className="text-zinc-200 bg-zinc-900 px-1.5 py-0.5 rounded text-xs">
                    youtube.com/shorts/...
                  </code>{" "}
                  identically, so an all-or-nothing rule breaks down as soon as you open your
                  syllabus.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  Why blocklists never stay finished
                </h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Maintaining a manual blocklist is a losing game because distractions constantly
                  shift across new domains, social feeds, and embedded players. When you have to
                  disable your blocker to watch one assigned video, the friction disappears and you
                  lose the guardrails protecting your{" "}
                  <Link
                    href="/study-timer"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    timed study timer session
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* H2 Section 2: 3 ways to block Shorts and keep lectures */}
          <section
            id="three-ways-to-block-shorts-and-keep-lectures"
            className="space-y-4 scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              What are the 3 ways to block Shorts and keep lecture videos?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              Students typically choose between YouTube&apos;s built-in shelf controls, browser
              extensions that hide Shorts from the page layout, or allowlist mode inside a
              focus-session tool like FlowState. Each option trades convenience against how
              strictly it stops impulsive clicks.
            </p>

            <div className="grid gap-4 pt-2">
              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  1. YouTube&apos;s own settings and their limits
                </h3>
                {/* TODO-VERIFY: Confirm current YouTube homepage shelf dismissal (30-day hide) and mobile "Not interested" / Playback in feeds options against Google Support docs. */}
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  YouTube does not offer a permanent, account-wide &ldquo;Off&rdquo; switch for
                  Shorts. On desktop, clicking the dismiss button or three-dot menu on the
                  homepage Shorts shelf hides it for 30 days, and on mobile you can mark
                  individual clips as &ldquo;Not interested&rdquo; or turn off feed autoplay.
                  However, direct{" "}
                  <code className="text-zinc-200 bg-zinc-900 px-1.5 py-0.5 rounded text-xs">
                    /shorts/
                  </code>{" "}
                  URLs, channel Shorts tabs, and search results remain accessible, and the shelf
                  returns automatically.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  2. Shorts-hiding browser extensions
                </h3>
                {/* TODO-VERIFY: Confirm exact UI toggles and bypass behavior of third-party Shorts-hiding extensions such as Unhook. */}
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Extensions such as Unhook clean up YouTube&apos;s interface by hiding the Shorts
                  shelf, sidebar button, and algorithmic recommendations. That lowers visual clutter
                  while keeping lectures playable, but hiding UI elements does not tie into a
                  focus timer or block other distracting websites. If you are deciding between a
                  UI-hider and a full blocker, see our{" "}
                  <Link
                    href="/vs/unhook"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    FlowState vs Unhook comparison
                  </Link>
                  .
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-500/30 bg-zinc-900/60 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  3. Allowlist mode in FlowState
                </h3>
                <p className="text-zinc-200 text-sm sm:text-base leading-relaxed">
                  FlowState flips the default from chasing blocklists to using Allowlist Mode:
                  everything is blocked during your focus session except the sites you explicitly
                  allow, such as YouTube lecture videos, while blocking Shorts. You pair that with
                  25m or 50m focus sprints, ambient sounds (Rain, Lo-Fi, Alpha waves, or Silent),
                  Most Important Tasks (MIT) tracking, a Google Gemini accountability coach
                  (Reality Check, Tactical, or Stoic), and a consistency heatmap with an immutable
                  ledger of missed days. For a look at how allowlist blocking differs from rigid
                  system lockouts, read{" "}
                  <Link
                    href="/vs/cold-turkey"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    FlowState vs Cold Turkey for students
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* H2 Section 3: Comparison Table */}
          <section id="method-comparison" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              How do the 3 Shorts-blocking methods compare?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              All three approaches leave standard YouTube lecture videos playable, but only
              allowlist mode inside a focus-session tool enforces Shorts blocking across timed
              study sprints.
            </p>

            <ComparisonTable
              caption="Comparison of YouTube's own settings, Shorts-hiding extensions, and FlowState Allowlist Mode"
              columns={COMPARISON_COLUMNS}
              rows={COMPARISON_ROWS}
              highlightColumnIndex={2}
            />
          </section>

          {/* H2 Section 4: 4-step Setup */}
          <section id="setup-in-flowstate" className="space-y-5 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              How do you set up FlowState on Chrome, Edge, and Brave?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              Setting up FlowState takes four steps on Chrome or Edge, and you only configure your
              lecture allowlist once before starting your first 25m or 50m focus session. Brave is
              also listed on the FlowState landing page (marked TODO-VERIFY until confirmed for
              your setup).
            </p>

            <StepList steps={SETUP_STEPS} />

            {/* Screenshot below the fold via next/image */}
            <figure className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4 space-y-3">
              <div className="overflow-hidden rounded-xl border border-white/10">
                <Image
                  src="/screenshots/blocked-page.png"
                  alt="FlowState lockdown screen showing that an unapproved site is blocked during an active focus session while approved focus resources remain accessible"
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
              <figcaption className="text-xs text-zinc-400">
                FlowState&apos;s lockdown screen intercepts blocked pages during an active focus
                session while keeping your allowlisted lecture resources open.
              </figcaption>
            </figure>

            {/* Primary CTA */}
            <div className="rounded-2xl border border-emerald-500/30 bg-zinc-900/60 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Ready to test it</span>
                </div>
                <p className="text-lg font-semibold text-white">
                  Block Shorts and keep your class lectures open
                </p>
                <p className="text-sm text-zinc-400">
                  Start a 25m or 50m focus session with Allowlist Mode in FlowState.
                </p>
              </div>
              <Link
                href="/?launch=1"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition-colors shrink-0"
              >
                <span>Launch Focus Session</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* H2 Section 5: What this won't do / When FlowState isn't the right fit */}
          <section id="what-this-wont-do" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              What won&apos;t this setup do, and when isn&apos;t FlowState the right fit?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              FlowState&apos;s allowlist extension protects your desktop browser during timed focus
              sessions, but it does not block Shorts inside the native YouTube mobile app on iOS
              or Android, and it does not enforce an OS-level hosts-file lock outside the browser.
            </p>
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
              <p>
                <strong className="font-semibold text-white">
                  When FlowState isn&apos;t the right fit:
                </strong>{" "}
                If you want an operating-system-wide lock that cannot be bypassed even by switching
                browsers or uninstalling extensions, a desktop-level blocker covered in our{" "}
                <Link
                  href="/blog/best-website-blocker-for-students"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  best website blocker for students guide
                </Link>{" "}
                may fit better. Likewise, if you never use a focus timer or task list and only
                want to hide the Shorts shelf permanently with zero session structure, a
                single-purpose UI extension is simpler.
              </p>
              <p>
                If your main struggle is breaking the habit of opening Shorts between study
                blocks on your phone or desk, pair this setup with the behavioral strategies in{" "}
                <Link
                  href="/blog/how-to-stop-youtube-shorts"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  how to stop YouTube Shorts while studying
                </Link>{" "}
                or read{" "}
                <Link
                  href="/blog/youtube-shorts-while-studying-lost-an-hour"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  why opening YouTube for class turns into losing an hour to Shorts
                </Link>
                , or pair your study sprints with{" "}
                <Link
                  href="/blog/how-to-use-an-ai-accountability-coach"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  how to use an AI accountability coach daily
                </Link>{" "}
                and our{" "}
                <Link
                  href="/blog/free-focus-website-timer-rain-sounds"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  browser focus website with timer and rain sounds
                </Link>
                .
              </p>
            </div>
          </section>

          {/* H2 Section 6: FAQ (UI + FAQPage JSON-LD) */}
          <FaqSection
            items={FAQS}
            heading="Frequently asked questions about blocking YouTube Shorts"
          />

          {/* Related Articles */}
          <RelatedArticles articles={GEO_RELATED_ARTICLES} />
        </article>
      </main>

      <Footer />
    </div>
  );
}
