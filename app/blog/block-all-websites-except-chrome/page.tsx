import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  HelpCircle,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Zap,
} from "lucide-react";
import AnswerBox from "@/components/seo/AnswerBox";
import JsonLd from "@/components/seo/JsonLd";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

const PAGE_URL =
  "https://flowstate-deepwork.vercel.app/blog/block-all-websites-except-chrome";
const PAGE_TITLE = "How to Block All Websites Except a Few on Chrome";
const PAGE_DESCRIPTION =
  "Blocklists never end. Here's how to block every website except the ones you need, using an allowlist on Chrome or Edge.";

const ANSWER_TEXT =
  "The only reliable way to block everything except a few sites is to use an allowlist (whitelist) blocker. Instead of maintaining a list of millions of distracting sites, you choose exactly which sites are allowed (e.g., youtube.com, github.com). Every other site is automatically blocked. FlowState's Chrome extension does this during focus sessions.";

const HOW_TO_NAME = "How to set up Allowlist Mode in Chrome";
const HOW_TO_DESCRIPTION =
  "Follow these three steps to block every website except your essential study or coding domains in Chrome or Edge.";

const SETUP_STEPS = [
  {
    name: "Install FlowState and switch to Allowlist Mode",
    text: "Add the FlowState extension to Chrome or Edge, open your focus session settings, and turn on Allowlist Mode so all unlisted websites are blocked by default.",
  },
  {
    name: "Add only the domains and paths you need",
    text: "Enter the exact sites required for your task—such as github.com, docs.python.org, or youtube.com/watch?v=...—while leaving social feeds and Shorts paths out of the allowlist.",
  },
  {
    name: "Launch your focus session",
    text: "Start your timer in FlowState. Any tab or link outside your allowlist is automatically redirected to a blocked page until your focus sprint finishes.",
  },
];

const EXAMPLE_ALLOWLISTS = [
  {
    persona: "For Medical Students",
    allowedDomains: "ankiweb.net, uworld.com, amboss.com, scholar.google.com",
    whyItWorks:
      "Keeps flashcards, question banks, and clinical references open while blocking news, Reddit, and short-form video.",
  },
  {
    persona: "For Software Developers",
    allowedDomains: "github.com, localhost, developer.mozilla.org, stackoverflow.com",
    whyItWorks:
      "Lets you push code, test local builds, and read documentation without drifting into X, Hacker News, or YouTube.",
  },
  {
    persona: "For Language Learners",
    allowedDomains: "deepl.com, wordreference.com, ankiweb.net, youtube.com/watch?v=...",
    whyItWorks:
      "Allows dictionaries, spaced repetition, and target-language lecture videos while blocking YouTube Shorts and social feeds.",
  },
];

const FAQS = [
  {
    question: "Can I allow a specific path on a website?",
    answer:
      "Yes, using Path Blocking. You can allow specific paths like youtube.com/watch?v=... for lectures or tutorials while keeping distracting paths like youtube.com/shorts/* blocked.",
  },
  {
    question: "What happens if I try to visit a blocked site?",
    answer:
      "You are immediately redirected to a clean FlowState blocked page that reminds you of your active focus session, keeping you from loading the distracting site.",
  },
  {
    question: "Does this work on Edge?",
    answer:
      "Yes. FlowState is available on Edge Add-ons as well as the Chrome Web Store, so allowlist mode works identically across both Chrome and Microsoft Edge.",
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "block all websites except one chrome",
    "allowlist website blocker",
    "whitelist only mode chrome",
    "block everything except",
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

export default function BlockAllWebsitesExceptChromePage() {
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
            <span>Launch Allowlist Session</span>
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
                Chrome Focus Guide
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

          {/* Section 1: Blocklist vs. Allowlist: Why blocklists fail */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Blocklist vs. Allowlist: Why blocklists fail
            </h2>
            <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 sm:p-7 space-y-4 text-slate-300 leading-relaxed">
              <p>
                Traditional blocklists put you in an endless game of whack-a-mole. You block
                Reddit, so your brain drifts to X. You block X, so you open Hacker News, Twitch, or
                a random news rabbit hole. There are millions of distracting websites—you can never
                list them all.
              </p>
              <p>
                An{" "}
                <Link
                  href="/allowlist-website-blocker"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
                >
                  allowlist website blocker
                </Link>{" "}
                flips the model completely. Instead of trying to name every distraction on the
                internet, you specify the 2 to 5 sites you actually need for the next hour—and
                everything else stays blocked by default.
              </p>
            </div>
          </section>

          {/* Section 2: 3 ways to block everything except a few sites */}
          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              3 ways to block everything except a few sites
            </h2>

            <div className="grid gap-4">
              {/* Option 1 */}
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <UserCheck className="w-5 h-5 text-amber-400 shrink-0" />
                    <h3 className="text-lg font-semibold text-white">1. Chrome Profiles</h3>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    Too Manual
                  </span>
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Creating a separate &ldquo;Study&rdquo; Chrome profile removes your saved
                  bookmarks and autofill history, which reduces visual clutter. However, it is too
                  manual and only hides bookmarks—nothing stops you from typing a distracting URL
                  into the address bar.
                </p>
              </div>

              {/* Option 2 */}
              <div className="bg-slate-900/40 border border-white/[0.06] rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Lock className="w-5 h-5 text-sky-400 shrink-0" />
                    <h3 className="text-lg font-semibold text-white">
                      2. Browser-level Policies
                    </h3>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20">
                    Too Complex
                  </span>
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Chrome Enterprise policies (<code className="text-slate-200 bg-zinc-900 px-1.5 py-0.5 rounded text-xs">URLBlocklist</code> and{" "}
                  <code className="text-slate-200 bg-zinc-900 px-1.5 py-0.5 rounded text-xs">URLAllowlist</code>)
                  can lock down a browser at the OS registry or policy JSON level. They are built
                  for IT administrators, require admin privileges, and are far too rigid for
                  switching between study and break sessions.
                </p>
              </div>

              {/* Option 3 */}
              <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                    <h3 className="text-lg font-semibold text-white">
                      3. Allowlist Blocker Extension (FlowState)
                    </h3>
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Only Reliable Way
                  </span>
                </div>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  An allowlist-first extension like FlowState enforces whitelist-only browsing
                  during timed focus sprints—no registry hacks, no desktop installer bloat (compare{" "}
                  <Link
                    href="/vs/cold-turkey"
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
                  >
                    FlowState vs Cold Turkey
                  </Link>
                  ), and full support for path-level rules.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: HowTo steps matching HowTo schema */}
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
          </section>

          {/* Section 4: Example allowlists for studying and coding */}
          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Example allowlists for studying and coding
            </h2>

            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-slate-900/40">
              <table className="w-full text-left border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-zinc-900/70 text-slate-200">
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Workflow</th>
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Allowed Domains</th>
                    <th className="py-3.5 px-4 sm:px-5 font-semibold">Why It Works</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-slate-300">
                  {EXAMPLE_ALLOWLISTS.map((row) => (
                    <tr key={row.persona} className="align-top hover:bg-white/[0.02] transition">
                      <td className="py-4 px-4 sm:px-5 font-semibold text-white whitespace-nowrap">
                        {row.persona}
                      </td>
                      <td className="py-4 px-4 sm:px-5 font-mono text-xs sm:text-sm text-emerald-300">
                        {row.allowedDomains}
                      </td>
                      <td className="py-4 px-4 sm:px-5">{row.whyItWorks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Primary CTA */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500/10 via-zinc-900/80 to-indigo-500/10 border border-emerald-500/20 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Whitelist-only focus
                </div>
                <p className="text-lg font-semibold text-white">
                  Block the entire web except what you need right now
                </p>
                <p className="text-sm text-slate-400">
                  Start an allowlist-protected focus session in Chrome or Edge in under a minute.
                </p>
              </div>
              <Link
                href="/?launch=1"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition shrink-0"
              >
                <span>Start Allowlist Session</span>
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
