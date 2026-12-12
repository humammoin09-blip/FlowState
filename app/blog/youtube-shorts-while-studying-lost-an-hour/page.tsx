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
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL =
  "https://flowstate-deepwork.vercel.app/blog/youtube-shorts-while-studying-lost-an-hour";
const PAGE_TITLE = "Opened YouTube for Class and Lost an Hour to Shorts? Fix It";
const PAGE_DESCRIPTION =
  "Open YouTube for a lecture, surface an hour later in Shorts? Why it happens and 5 fixes that work, from friction to blocking Shorts only.";
const PAGE_H1 =
  "You Opened YouTube for a Lecture and Lost an Hour to Shorts: Why It Happens and How to Stop";
const SCREENSHOT_URL =
  "https://flowstate-deepwork.vercel.app/screenshots/focus-timer.png";

const TOC_ITEMS = [
  {
    id: "why-shorts-pull-you-in",
    label: "Why do YouTube Shorts pull you in when you only opened a lecture?",
  },
  {
    id: "five-fixes",
    label: "What are 5 fixes for YouTube Shorts while studying, from lightest to strongest?",
  },
  {
    id: "keep-lectures-remove-feed",
    label: "How can you keep class lectures and remove the Shorts feed?",
  },
  {
    id: "faq",
    label: "Frequently asked questions",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "Why do I keep watching YouTube Shorts instead of studying?",
    answer:
      "YouTube places Shorts right next to your class lectures and removes natural stopping cues with an auto-advancing vertical feed. When your brain is tired or stuck on hard material, a 30-second clip feels like a low-effort break that quietly stretches into an hour.",
  },
  {
    question: "How do I stop watching Shorts while studying on YouTube without losing lectures?",
    answer:
      "Bookmark direct lecture URLs to skip the homepage, use a timed study sprint with a clear end point, or turn on allowlist mode in a tool like FlowState so youtube.com/watch?v=... stays open while youtube.com/shorts/* is blocked.",
  },
  {
    question: "Are there proven studies showing YouTube Shorts cause attention damage?",
    answer:
      "Research on short-form video and student study habits is still developing, and findings vary across age groups and study designs. Rather than relying on broad claims, it is more practical to notice the observable mechanism: endless autoplay feeds remove natural stopping points during study sessions.",
  },
  {
    question: "Is it better to quit YouTube completely during exam prep?",
    answer:
      "Usually no. If your classes, lab walkthroughs, or coding tutorials live on YouTube, banning the whole site forces you to turn your blocker off mid-session. Separating lecture watch pages from the Shorts feed is more sustainable.",
  },
  {
    question: "What if I still click away when a lecture gets boring?",
    answer:
      "Pair Shorts blocking with a 25m or 50m timed focus session, define one Most Important Task (MIT) before you press play, and use check-ins or an accountability coach so you know when the session ends.",
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "i open youtube for class and end up watching shorts",
    "why do i keep watching youtube shorts instead of studying",
    "stop watching shorts while studying on youtube",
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
        alt: "FlowState focus timer running a 25-minute deep work session with Allowlist mode active and a 5-second hold Panic Button",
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

export default function YouTubeShortsWhileStudyingLostAnHourPage() {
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
                Study Habits &amp; Focus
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
                You lose an hour to Shorts because your lecture and an endless, auto-advancing
                feed share the same tab, removing natural stopping cues when your focus dips. Fix
                it by adding friction, scheduling breaks, setting a timed end point, or using
                FlowState, a Deep Work OS with a Pomodoro timer, AI accountability coach, and
                allowlist website blocker.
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

          {/* H2 Section 1: Why Shorts pull you in */}
          <section id="why-shorts-pull-you-in" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Why do YouTube Shorts pull you in when you only opened a lecture?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              Opening YouTube for class puts your study material one click away from an endless
              vertical feed designed to keep playing. Formal long-term research on short-form
              video and academic performance is still limited and mixed, so it helps to look at
              two simple, observable mechanisms in your browser instead of dramatic claims.
            </p>

            <div className="grid gap-4 pt-2">
              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">Short endless feeds</h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  A recorded 45-minute lecture has a clear progress bar and a visible finish line.
                  Shorts remove that finish line: each clip ends in seconds and immediately cues
                  the next one. Because there is no page reload, search step, or &ldquo;end of
                  episode&rdquo; pause, you never hit a natural decision point where you have to
                  choose whether to keep watching.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  The &ldquo;one quick look&rdquo; break trap
                </h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Most students do not open YouTube intending to procrastinate. You hit a dense
                  slide, feel mentally tired, and tell yourself you will watch one 30-second clip
                  before resuming notes. Without a timer or boundary telling you when the break is
                  over, ten clips pass before you notice you never went back to the lecture tab.
                </p>
              </div>
            </div>
          </section>

          {/* H2 Section 2: 5 fixes from lightest to strongest */}
          <section id="five-fixes" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              What are 5 fixes for YouTube Shorts while studying, from lightest to strongest?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              You do not have to jump straight to locking down your computer if a lighter habit
              solves the problem. Start with the lightest friction that stops your drift, and move
              down the list until you stop losing study blocks.
            </p>

            <div className="grid gap-4 pt-2">
              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  1. Add friction before you open YouTube
                </h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Stop typing{" "}
                  <code className="text-zinc-200 bg-zinc-900 px-1.5 py-0.5 rounded text-xs">
                    youtube.com
                  </code>{" "}
                  into your address bar when you want a class video. Bookmark your course playlist
                  or syllabus links directly so you land straight on a watch page without passing
                  the homepage Shorts shelf. Watching in full-screen or theater mode also keeps
                  related thumbnails out of sight.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  2. Schedule explicit Shorts breaks instead of &ldquo;just one clip&rdquo;
                </h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Unplanned micro-breaks are where hours disappear. If you want to watch Shorts,
                  move them to a defined 10-minute window after your study block is finished—and
                  ideally on a separate device or after closing your notes—rather than squeezing
                  clips into the middle of a lecture.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  3. Block Shorts only while keeping lectures open
                </h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  When willpower and bookmarks are not enough, separate the two URLs technically.
                  With path-level blocking or allowlist mode, your browser allows lecture watch
                  pages while blocking Shorts paths during study hours. If you want the exact
                  setup, see our guide on how to{" "}
                  <Link
                    href="/blog/block-youtube-shorts-without-blocking-lectures"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    block YouTube Shorts without blocking lecture videos
                  </Link>
                  .
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  4. Use a timed session with a clear end point
                </h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Open-ended studying invites drifting because there is no finish line. Commit to
                  a bounded 25m or 50m sprint using a{" "}
                  <Link
                    href="/study-timer"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    study timer with built-in blocking
                  </Link>{" "}
                  or an{" "}
                  <Link
                    href="/adhd-focus-timer"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    ADHD focus timer
                  </Link>{" "}
                  if time blindness makes 10 minutes feel like 60. In FlowState, you can pair 25m
                  or 50m sessions with Rain, Lo-Fi, Alpha waves, or Silent audio, track your Most
                  Important Tasks (MIT), and rely on a Panic Button that requires holding for 5
                  seconds before quitting early.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-semibold text-white">
                  5. Add accountability check-ins when motivation drops
                </h3>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  Solo studying makes it easy to rationalize quitting early. Pairing your sprints
                  with an{" "}
                  <Link
                    href="/ai-accountability-partner"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
                  >
                    AI accountability partner
                  </Link>{" "}
                  gives you a structured check-in before you bail. FlowState&apos;s Google Gemini
                  coach offers three tones—Reality Check, Tactical, and Stoic—alongside a
                  consistency heatmap with an immutable ledger of missed days and streak tracking.
                </p>
              </div>
            </div>

            {/* Screenshot below the fold via next/image */}
            <figure className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4 space-y-3 pt-2">
              <div className="overflow-hidden rounded-xl border border-white/10">
                <Image
                  src="/screenshots/focus-timer.png"
                  alt="FlowState focus timer running a 25-minute deep work sprint with Allowlist mode active, soundscape options, and a 5-second hold Panic Button"
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
              <figcaption className="text-xs text-zinc-400">
                A bounded 25-minute or 50-minute focus sprint in FlowState keeps Allowlist mode
                active and requires a 5-second hold on the Panic Button to quit early.
              </figcaption>
            </figure>
          </section>

          {/* H2 Section 3: Keep the lectures and remove the feed */}
          <section id="keep-lectures-remove-feed" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              How can you keep class lectures and remove the Shorts feed?
            </h2>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
              The most reliable fix is separating what you need for class from the feed that
              steals your hour. Follow our step-by-step setup guide to{" "}
              <Link
                href="/blog/block-youtube-shorts-without-blocking-lectures"
                className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-colors"
              >
                block YouTube Shorts while keeping lecture videos accessible on Chrome and Edge
              </Link>
              .
            </p>

            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
              <p>
                <strong className="font-semibold text-white">
                  When FlowState isn&apos;t the right fit:
                </strong>{" "}
                FlowState&apos;s allowlist extension runs in desktop browsers (Chrome and Edge;
                Brave is listed on the landing page and marked TODO-VERIFY), so it will not block
                Shorts inside the native YouTube mobile app on your phone. If most of your
                scrolling happens in bed on mobile rather than at your desk, start by removing the
                mobile app or moving your phone to another room while you study.
              </p>
            </div>

            {/* Primary CTA */}
            <div className="rounded-2xl border border-emerald-500/30 bg-zinc-900/60 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Protect your next study block</span>
                </div>
                <p className="text-lg font-semibold text-white">
                  Keep your lectures open and lock out Shorts during sprints
                </p>
                <p className="text-sm text-zinc-400">
                  Start a 25m or 50m session in FlowState with Allowlist mode and MIT tracking.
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

          {/* H2 Section 4: FAQ */}
          <FaqSection
            items={FAQS}
            heading="Frequently asked questions about losing time to Shorts while studying"
          />

          {/* Related Articles */}
          <RelatedArticles articles={GEO_RELATED_ARTICLES} />
        </article>
      </main>

      <Footer />
    </div>
  );
}
