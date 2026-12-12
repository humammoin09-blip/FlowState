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
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import StepList, { type StepItem } from "@/components/seo/StepList";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL =
  "https://flowstate-deepwork.vercel.app/blog/free-focus-website-timer-rain-sounds";
const PAGE_TITLE = "Free Focus Website With Timer & Rain Sounds (No Download)";
const PAGE_DESCRIPTION =
  "Need to focus right now? Use a free browser focus timer with rain and lo-fi sounds, no download. Add the blocker later if you want it.";
const PAGE_H1 = "A Free Focus Website With a Timer and Rain Sounds (No Download)";
const SCREENSHOT_URL =
  "https://flowstate-deepwork.vercel.app/screenshots/focus-timer.png";

const TOC_ITEMS = [
  {
    id: "what-you-get-in-the-browser",
    label: "What do you get right in your browser?",
  },
  {
    id: "start-in-three-steps",
    label: "How do you start a focus session in 3 steps?",
  },
  {
    id: "when-to-add-the-blocker",
    label: "When should you add the browser blocker extension?",
  },
  {
    id: "browser-vs-app-vs-youtube",
    label: "How does a browser focus site compare to an app or YouTube study videos?",
  },
  {
    id: "faq",
    label: "Frequently asked questions",
  },
];

// TODO-VERIFY before publishing: Confirm that the timer and ambient sounds work for guests without sign-in, and that no download or payment is needed.
const START_STEPS: StepItem[] = [
  {
    name: "Open FlowState in your browser",
    text: "Launch the FlowState web app directly in your desktop browser without installing a desktop program (TODO-VERIFY: confirm guest access works without sign-in or payment).",
  },
  {
    name: "Pick a timer mode, soundscape, and one MIT",
    text: "Select either a 25m or 50m focus sprint, choose Rain, Lo-Fi, Alpha waves, or Silent audio, and enter one Most Important Task (MIT) for the block.",
  },
  {
    name: "Start the timer and work until the break",
    text: "Press start to run your session. When the sprint finishes, take the built-in break/rest interval—or hold the Panic Button for 5 seconds if you genuinely need to end early.",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "Do I need to download a desktop app to use the timer and rain sounds?",
    answer:
      "No. The focus timer (25m and 50m modes) and ambient sounds (Rain, Lo-Fi, Alpha waves, Silent) run directly in your browser. You only install the browser extension later if you want site blocking.",
  },
  {
    question: "Can guests use the timer and sounds without signing in or paying?",
    answer:
      // TODO-VERIFY before publishing: Confirm guest access without sign-in and no payment required.
      "TODO-VERIFY: Confirm before publishing whether guest users can run the timer and ambient sounds without creating an account or paying.",
  },
  {
    question: "What ambient sounds are built into FlowState?",
    answer:
      "FlowState includes four soundscape options alongside the focus timer: Rain, Lo-Fi, Alpha waves, and Silent.",
  },
  {
    question: "Can I block distracting websites like YouTube Shorts later?",
    answer:
      "Yes. Whenever you are ready, you can add the FlowState browser extension for Chrome or Edge (Brave is listed on the landing page; TODO-VERIFY) to enable Allowlist Mode during focus sessions.",
  },
  {
    question: "Why use a focus website instead of a YouTube 'study with me' video?",
    answer:
      "A YouTube video puts Shorts and recommended clips one click away in the same tab, whereas a dedicated browser focus site keeps your timer, soundscape, and single MIT in a clean workspace.",
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "free focus website with timer and rain sounds",
    "focus website no download",
    "free study timer with rain sounds in browser",
    "focus site with ambient sounds",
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
        alt: "FlowState browser focus timer showing 25m focus mode, break and rest tabs, and Rain, Lo-Fi, Alpha, and Silent soundscape controls",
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

export default function FreeFocusWebsiteTimerRainSoundsPage() {
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    datePublished: "2026-12-13T00:00:00Z",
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
    name: "Start a browser focus session with timer and rain sounds in 3 steps",
    description:
      "Three steps to launch FlowState in your browser with a 25m or 50m focus timer, Rain or Lo-Fi sounds, and one MIT.",
    step: START_STEPS.map((step, index) => ({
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
                Browser Focus Tool
              </span>
              <span className="text-zinc-600">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-400">
                <Clock className="w-3.5 h-3.5" />
                5 min read
              </span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400">Last updated: December 2026</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.15]">
              {PAGE_H1}
            </h1>

            {/* TODO-VERIFY before publishing: Confirm guest access without sign-in and no payment required. */}
            <AnswerBox label="Short answer">
              <strong>
                You can start a focus sprint right in your browser with no desktop download using
                FlowState, a Deep Work OS with a Pomodoro timer, AI accountability coach, and
                allowlist website blocker. Choose 25m or 50m focus modes, turn on Rain, Lo-Fi, or
                Alpha waves, pick one task, and add the blocker extension later if you want it.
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

          {/* H2 Section 1: What you get in the browser */}
          <section id="what-you-get-in-the-browser" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              What do you get right in your browser?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              Opening FlowState in a browser tab gives you structured 25m and 50m timer modes,
              built-in ambient soundscapes, and a single-session task target without installing a
              desktop app first.
            </p>

            <div className="grid gap-4 pt-2">
              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">Timer modes</h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Switch between a classic 25m{" "}
                  <Link
                    href="/pomodoro-timer"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    Pomodoro timer
                  </Link>{" "}
                  and a longer 50m{" "}
                  <Link
                    href="/deep-work-timer"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    deep work timer
                  </Link>{" "}
                  with built-in break and rest intervals, plus a Panic Button that requires holding
                  for 5 seconds to quit early.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">Rain, Lo-Fi, Alpha waves</h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Play steady Rain, Lo-Fi, or Alpha waves directly inside the timer tab—or switch
                  to Silent when you want total quiet—so you do not have to open a separate music
                  or video tab just for background audio.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">One MIT per session</h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Pair your sprint with Most Important Tasks (MIT) tracking so you commit to one
                  clear deliverable before the clock starts, alongside a consistency heatmap and
                  streak tracking.
                </p>
              </div>
            </div>
          </section>

          {/* H2 Section 2: Start a session in 3 steps */}
          <section id="start-in-three-steps" className="space-y-5 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              How do you start a focus session in 3 steps?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              You can go from opening the tab to running a timed sprint with rain sounds in under
              a minute, with no desktop installer required.
            </p>

            <StepList steps={START_STEPS} />

            {/* Screenshot below the fold via next/image */}
            <figure className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4 space-y-3">
              <div className="overflow-hidden rounded-xl border border-white/10">
                <Image
                  src="/screenshots/focus-timer.png"
                  alt="FlowState browser focus timer showing 25m focus mode, break and rest tabs, 5-second hold Panic Button, and Rain, Lo-Fi, Alpha, and Silent soundscape options"
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
              <figcaption className="text-xs text-zinc-400">
                FlowState&apos;s browser timer includes 25m/50m focus modes, break/rest tabs, and
                built-in Rain, Lo-Fi, Alpha, and Silent soundscapes.
              </figcaption>
            </figure>

            {/* Primary CTA */}
            <div className="rounded-2xl border border-emerald-500/30 bg-zinc-900/60 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Ready to start</span>
                </div>
                <p className="text-lg font-semibold text-white">
                  Launch the browser timer with rain sounds right now
                </p>
                <p className="text-sm text-zinc-400">
                  Start a 25m or 50m sprint in your browser and add the blocker extension later if
                  you need it.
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

          {/* H2 Section 3: When to add the blocker extension */}
          <section id="when-to-add-the-blocker" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              When should you add the browser blocker extension?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              Start with just the browser timer and rain sounds if you only need structure. Add the
              Chrome or Edge extension (Brave is listed on the landing page; TODO-VERIFY) when you
              notice yourself opening new tabs mid-sprint.
            </p>
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
              <p>
                With the extension enabled, Allowlist Mode blocks everything except the study
                resources you approve—for example, letting you{" "}
                <Link
                  href="/blog/block-youtube-shorts-without-blocking-lectures"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  keep YouTube lecture videos open while blocking Shorts
                </Link>
                —and pairs cleanly with our{" "}
                <Link
                  href="/study-timer"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  study timer with built-in blocking
                </Link>
                .
              </p>
              <p>
                <strong className="font-semibold text-white">
                  When FlowState isn&apos;t the right fit:
                </strong>{" "}
                If you want a pure ambient noise mixer with dozens of layered tracks (like coffee
                shop chatter, thunder, and fireplace) or offline mobile audio on iOS and Android, a
                dedicated mobile sound app fits better.
              </p>
            </div>
          </section>

          {/* H2 Section 4: Browser focus site vs app vs YouTube "study with me" videos */}
          <section id="browser-vs-app-vs-youtube" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              How does a browser focus site compare to an app or YouTube &ldquo;study with me&rdquo; videos?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              A browser focus site starts faster than a desktop install and avoids the Shorts and
              sidebar traps built into YouTube &ldquo;study with me&rdquo; streams.
            </p>
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
              <p>
                YouTube rain playlists and study-with-me streams are easy to start, but they keep
                you inside a recommendation feed where one click pulls you into unrelated clips.
                Desktop apps avoid the browser feed, yet require downloading and updating software.
                If you want to compare a full list of web-based tools, browse our roundup of{" "}
                <Link
                  href="/focus-sites"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  the best focus sites for deep work
                </Link>
                .
              </p>
            </div>
          </section>

          {/* H2 Section 5: FAQ */}
          <FaqSection
            items={FAQS}
            heading="Frequently asked questions about using a browser focus website"
          />

          {/* Related Articles */}
          <RelatedArticles articles={GEO_RELATED_ARTICLES} />
        </article>
      </main>

      <Footer />
    </div>
  );
}
