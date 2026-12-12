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
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL =
  "https://flowstate-deepwork.vercel.app/blog/concentration-apps-that-block-websites";
const PAGE_TITLE = "Concentration Apps That Actually Block Distracting Websites";
const PAGE_DESCRIPTION =
  "Most concentration apps only run a timer. Compare ones that also block distracting sites, with honest pros, cons and who each fits.";
const PAGE_H1 =
  "Concentration Apps That Actually Block Distracting Websites (Not Just Timers)";
const SCREENSHOT_URL =
  "https://flowstate-deepwork.vercel.app/screenshots/blueprint.png";

const TOC_ITEMS = [
  {
    id: "timer-vs-enforced-focus",
    label: "Why do timer-only apps fail compared to apps that enforce focus?",
  },
  {
    id: "what-to-look-for",
    label: "What should you look for in a concentration app with a website blocker?",
  },
  {
    id: "comparison-table",
    label: "How do top concentration apps with website blockers compare?",
  },
  {
    id: "which-fits-which-student",
    label: "Which concentration app fits which student?",
  },
  {
    id: "faq",
    label: "Frequently asked questions",
  },
];

const COMPARISON_COLUMNS = [
  "FlowState",
  "Cold Turkey",
  "Freedom",
  "Forest",
  "LeechBlock NG",
];

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: "Website blocking",
    values: [
      "Yes — browser extension blocks sites during active focus sessions.",
      // TODO-VERIFY: Confirm current Cold Turkey Blocker website/app blocking capabilities on getcoldturkey.com.
      "Yes — system-level website and application blocker (TODO-VERIFY).",
      // TODO-VERIFY: Confirm current Freedom website and app blocking capabilities on freedom.to.
      "Yes — network/device-level website and app blocker (TODO-VERIFY).",
      // TODO-VERIFY: Confirm current Forest browser extension vs mobile app blocking capabilities on forestapp.cc.
      "Partial — mobile app focus lock and optional browser blocklist extension (TODO-VERIFY).",
      // TODO-VERIFY: Confirm current LeechBlock NG website blocking capabilities on proginosko.com/leechblock.
      "Yes — browser extension block sets with time/schedule rules (TODO-VERIFY).",
    ],
  },
  {
    label: "Allowlist support",
    values: [
      "Yes — Allowlist Mode blocks everything except approved sites (e.g., YouTube lectures while blocking Shorts).",
      // TODO-VERIFY: Confirm Cold Turkey's current exception/whitelist rules on getcoldturkey.com.
      "Yes — supports blocklist exceptions/whitelists in desktop blocker (TODO-VERIFY).",
      // TODO-VERIFY: Confirm whether Freedom supports allowlist-only mode vs blocklists on freedom.to.
      "Partial — primarily blocklist-based; verify allowlist options (TODO-VERIFY).",
      // TODO-VERIFY: Confirm whether Forest Chrome extension supports allowlist mode on forestapp.cc.
      "Partial — primarily blocklist-based in browser extension (TODO-VERIFY).",
      // TODO-VERIFY: Confirm LeechBlock NG exception (+domain) syntax and allowlist support.
      "Yes — supports exception rules and allowlist patterns (TODO-VERIFY).",
    ],
  },
  {
    label: "Focus timer",
    values: [
      "Yes — 25m and 50m focus modes with break/rest and ambient sounds.",
      // TODO-VERIFY: Confirm Cold Turkey's built-in Pomodoro/timer features on getcoldturkey.com.
      "Yes — scheduled blocks and optional Pomodoro-style timer in paid tiers (TODO-VERIFY).",
      // TODO-VERIFY: Confirm Freedom's current session timer and scheduled blocks on freedom.to.
      "Yes — timed and recurring focus sessions (TODO-VERIFY).",
      // TODO-VERIFY: Confirm Forest's Pomodoro/timer features on forestapp.cc.
      "Yes — core visual Pomodoro-style countdown timer (TODO-VERIFY).",
      // TODO-VERIFY: Confirm whether LeechBlock NG includes a Pomodoro timer or only time-limit counters.
      "Partial — time-limit and schedule windows rather than a Pomodoro timer (TODO-VERIFY).",
    ],
  },
  {
    label: "AI coach",
    values: [
      "Yes — Google Gemini accountability coach (Reality Check, Tactical, Stoic).",
      // TODO-VERIFY: Confirm Cold Turkey has no AI accountability coach.
      "No — focuses on strict lockouts (TODO-VERIFY).",
      // TODO-VERIFY: Confirm Freedom has no AI accountability coach.
      "No — focuses on cross-device blocking (TODO-VERIFY).",
      // TODO-VERIFY: Confirm Forest has no AI accountability coach.
      "No — focuses on visual tree gamification (TODO-VERIFY).",
      // TODO-VERIFY: Confirm LeechBlock NG has no AI accountability coach.
      "No — rule-based browser extension only (TODO-VERIFY).",
    ],
  },
  {
    label: "Platforms",
    values: [
      "Web app + Chrome and Edge extension (Brave listed on landing page; TODO-VERIFY).",
      // TODO-VERIFY: Confirm Cold Turkey supported OSes (Windows, macOS, browser extensions) on getcoldturkey.com.
      "Windows, macOS, and browser extensions (TODO-VERIFY).",
      // TODO-VERIFY: Confirm Freedom supported OSes (Windows, macOS, iOS, Android, Chrome) on freedom.to.
      "Windows, macOS, iOS, Android, and browser extensions (TODO-VERIFY).",
      // TODO-VERIFY: Confirm Forest supported platforms (iOS, Android, Chrome/Firefox) on forestapp.cc.
      "iOS, Android, and browser extensions (TODO-VERIFY).",
      // TODO-VERIFY: Confirm LeechBlock NG supported browsers on proginosko.com/leechblock.
      "Chrome, Firefox, Edge, and Chromium browsers (TODO-VERIFY).",
    ],
  },
];

const FAQS: FaqItem[] = [
  {
    question: "What is the difference between a concentration timer and a website blocker?",
    answer:
      "A concentration timer only counts down minutes and plays an alarm, leaving every distracting tab open. A concentration app with a website blocker actively intercepts unapproved sites in your browser or operating system so impulsive tab switches are stopped.",
  },
  {
    question: "Why is allowlist mode better than a blocklist for students?",
    answer:
      "With a blocklist, you constantly add new distracting sites and still run into trouble when a useful site like YouTube hosts both class lectures and Shorts. Allowlist mode blocks everything by default during a session except the specific resources you approve.",
  },
  {
    question: "Can I use a concentration website blocker on Chrome and Edge?",
    answer:
      "Yes. FlowState's browser extension works on Google Chrome and Microsoft Edge (Brave is listed on the FlowState landing page and marked TODO-VERIFY), letting you enforce Allowlist Mode during 25m and 50m focus sessions.",
  },
  {
    question: "Which app is best if I also need mobile app blocking on iOS or Android?",
    answer:
      "If blocking native mobile apps on iOS or Android is your main priority, cross-device tools like Freedom or Forest (TODO-VERIFY against their current official sites) target phones directly, whereas FlowState focuses on desktop browser sessions.",
  },
  {
    question: "How does FlowState stop you from turning off the blocker mid-session?",
    answer:
      "FlowState pairs its 25m and 50m focus timer with a Panic Button that requires holding for 5 seconds to quit a session early, plus a consistency heatmap with an immutable ledger of missed days.",
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "concentration apps that block websites",
    "concentration app with website blocker",
    "focus app that blocks social media for students",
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
        alt: "FlowState Today's Focus Blueprint showing allowlisted study domains including youtube.com, python.langchain.com, github.com, and stackoverflow.com",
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

export default function ConcentrationAppsThatBlockWebsitesPage() {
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
                Website Blocker Comparison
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
                Most concentration apps only count down minutes, leaving every distracting tab
                open. Apps that actually block websites—like FlowState, a Deep Work OS with a
                Pomodoro timer, AI accountability coach, and allowlist website blocker—enforce
                focus by intercepting unapproved sites during your sprint, unlike Cold Turkey,
                Freedom, or Forest.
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

          {/* H2 Section 1: Timer apps vs apps that enforce focus */}
          <section id="timer-vs-enforced-focus" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Why do timer-only apps fail compared to apps that enforce focus?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              A passive countdown clock relies on your willpower every time your cursor drifts
              toward a new tab, whereas an enforced concentration app removes the option to open
              distractions mid-sprint. For a broader look at study tools beyond blocking, see our
              roundup of{" "}
              <Link
                href="/concentration-apps"
                className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
              >
                the best concentration apps for studying
              </Link>{" "}
              and{" "}
              <Link
                href="/focus-sites"
                className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
              >
                focus sites for distraction-free work
              </Link>
              .
            </p>
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 text-zinc-300 text-sm sm:text-base leading-relaxed">
              When you study in a browser, the problem is rarely forgetting to start a clock—it
              is reflexive tab-switching when coursework feels slow. Concentration apps with a
              built-in website blocker put a hard stop between that reflex and the feed, so your
              25-minute or 50-minute block stays intact.
            </div>
          </section>

          {/* H2 Section 2: What to look for */}
          <section id="what-to-look-for" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              What should you look for in a concentration app with a website blocker?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              Not all website blockers handle real student workflows well. Before picking one,
              check how it separates allowed study sites from distractions, how hard it is to
              disable mid-session, and which browsers it supports.
            </p>

            <div className="grid gap-4 pt-2">
              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">Allowlist vs blocklist</h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  A blocklist tries to name every distracting site on the internet, which breaks
                  whenever you find a new feed—or when you need{" "}
                  <code className="text-emerald-300 bg-zinc-900 px-1.5 py-0.5 rounded text-xs">
                    youtube.com
                  </code>{" "}
                  for lectures while avoiding Shorts. Allowlist mode flips the rule: it blocks
                  everything except the sites you explicitly approve, such as allowing YouTube
                  lectures while blocking Shorts.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">Can you bypass it?</h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  A blocker with an instant off-switch rarely survives a tough study night. Look
                  for intentional friction: FlowState uses a Panic Button that requires holding for
                  5 seconds to quit a focus session early, paired with a consistency heatmap and an
                  immutable ledger of missed days.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  Does it work in your browser?
                </h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Check browser and OS compatibility before committing your routine. FlowState&apos;s
                  browser extension supports Google Chrome and Microsoft Edge during focus sessions
                  (Brave is listed on the landing page and marked TODO-VERIFY), while desktop or
                  mobile-first blockers target system-wide apps.
                </p>
              </div>
            </div>

            {/* Screenshot below the fold via next/image */}
            <figure className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4 space-y-3 pt-2">
              <div className="overflow-hidden rounded-xl border border-white/10">
                <Image
                  src="/screenshots/blueprint.png"
                  alt="FlowState Today's Focus Blueprint showing allowlisted study domains including youtube.com, python.langchain.com, github.com, and stackoverflow.com"
                  width={1100}
                  height={210}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
              <figcaption className="text-xs text-zinc-400">
                Allowlist mode in FlowState&apos;s Focus Blueprint lets you approve exact study
                domains while blocking everything else during a session.
              </figcaption>
            </figure>
          </section>

          {/* H2 Section 3: Comparison Table */}
          <section id="comparison-table" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              How do top concentration apps with website blockers compare?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              The table below compares FlowState, Cold Turkey, Freedom, Forest, and LeechBlock NG
              on blocking, allowlist support, timer structure, AI coaching, and platforms.
              Competitor cells are marked TODO-VERIFY against each product&apos;s current official
              documentation.
            </p>

            <ComparisonTable
              caption="Comparison of concentration apps that block websites"
              columns={COMPARISON_COLUMNS}
              rows={COMPARISON_ROWS}
              highlightColumnIndex={0}
            />
          </section>

          {/* H2 Section 4: Which fits which student */}
          <section id="which-fits-which-student" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Which concentration app fits which student?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              The right tool depends on where you lose focus: desktop browser tabs, native phone
              apps, or operating-system-wide distractions.
            </p>

            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
              <ul className="space-y-2.5 list-disc list-inside">
                <li>
                  <strong className="font-semibold text-white">FlowState:</strong> Best if you
                  study in Chrome or Edge and want Allowlist Mode paired with 25m/50m focus timers,
                  ambient sounds (Rain, Lo-Fi, Alpha waves, Silent), Most Important Tasks (MIT)
                  tracking, and a Gemini AI accountability coach (Reality Check, Tactical, Stoic).
                </li>
                <li>
                  <strong className="font-semibold text-white">Cold Turkey:</strong> Best if you
                  need an OS-level desktop lock across multiple browsers and local apps; see our{" "}
                  <Link
                    href="/vs/cold-turkey"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    FlowState vs Cold Turkey comparison
                  </Link>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-white">Freedom:</strong> Best if you want
                  synced blocking across desktop and mobile devices; see{" "}
                  <Link
                    href="/vs/freedom"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    FlowState vs Freedom
                  </Link>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-white">Forest:</strong> Best if visual tree
                  gamification on your phone keeps you motivated; see{" "}
                  <Link
                    href="/vs/forest"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    FlowState vs Forest
                  </Link>
                  .
                </li>
              </ul>

              <p className="pt-1">
                <strong className="font-semibold text-white">
                  When FlowState isn&apos;t the right fit:
                </strong>{" "}
                If you primarily need native iOS/Android app blocking or an OS-level hosts/kernel
                lock that survives uninstalling a browser extension, a desktop/mobile blocker fits
                better. For a wider look at student study tools beyond blocking, read{" "}
                <Link
                  href="/blog/best-focus-apps-for-students"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                >
                  best focus apps for students
                </Link>
                .
              </p>
            </div>

            {/* Primary CTA */}
            <div className="rounded-2xl border border-emerald-500/30 bg-zinc-900/60 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Enforce your next study block</span>
                </div>
                <p className="text-lg font-semibold text-white">
                  Pair a 25m or 50m timer with Allowlist Mode in FlowState
                </p>
                <p className="text-sm text-zinc-400">
                  Keep your class resources open and block everything else during your sprint.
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

          {/* H2 Section 5: FAQ */}
          <FaqSection
            items={FAQS}
            heading="Frequently asked questions about concentration apps that block websites"
          />

          {/* Related Articles */}
          <RelatedArticles articles={GEO_RELATED_ARTICLES} />
        </article>
      </main>

      <Footer />
    </div>
  );
}
