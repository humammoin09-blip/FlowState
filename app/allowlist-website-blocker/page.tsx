import type { Metadata } from "next";
import Link from "next/link";
import {
  Zap,
  ArrowLeft,
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Check,
  X,
  ArrowRight,
  Layers,
  ListChecks,
  Scale,
  HelpCircle,
} from "lucide-react";
import Footer from "@/components/Footer";
import RelatedArticles, { GEO_RELATED_ARTICLES } from "@/components/RelatedArticles";

export const metadata: Metadata = {
  title: "The Allowlist Website Blocker (Block Everything Except What You Need)",
  description:
    "Blocklists fail because there is always a new distraction. Learn how an allowlist website blocker works and why FlowState is the best free option.",
  keywords: [
    "allowlist website blocker",
    "whitelist mode website blocker",
    "block everything except",
    "allowlist blocker",
  ],
  alternates: {
    canonical: "https://flowstate-deepwork.vercel.app/allowlist-website-blocker",
  },
  openGraph: {
    title: "The Allowlist Website Blocker (Block Everything Except What You Need)",
    description:
      "Blocklists fail because there is always a new distraction. Learn how an allowlist website blocker works and why FlowState is the best free option.",
    url: "https://flowstate-deepwork.vercel.app/allowlist-website-blocker",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Allowlist Website Blocker (Block Everything Except What You Need)",
    description:
      "Blocklists fail because there is always a new distraction. Learn how an allowlist website blocker works and why FlowState is the best free option.",
  },
};

export default function AllowlistWebsiteBlockerPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "The Allowlist Website Blocker: Block Everything Except What You Need",
    description:
      "Blocklists fail because there is always a new distraction. Learn how an allowlist website blocker works and why FlowState is the best free option.",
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
    datePublished: "2026-12-09T00:00:00Z",
    dateModified: "2026-12-09T00:00:00Z",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://flowstate-deepwork.vercel.app/allowlist-website-blocker",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can I allow only one YouTube channel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. With FlowState's surgical URL and allowlist rules, you can permit specific educational video URLs, playlists, or a single YouTube channel while blocking the rest of YouTube, including YouTube Shorts and homepage recommendations, so you stay focused on lectures without algorithmic rabbit holes.",
        },
      },
      {
        "@type": "Question",
        name: "Does it work on Edge?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. FlowState Blocker works on Microsoft Edge as well as Google Chrome, Brave, Opera, and other Chromium-based browsers. It syncs directly with your FlowState focus timer to enforce your allowlist across your desktop study and work sessions.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between a blocklist and an allowlist website blocker?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A blocklist only blocks sites you manually add, leaving the rest of the internet open to new distractions. An allowlist website blocker blocks everything by default and permits only the exact domains and tools you approve for your session.",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Article & FAQPage Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
                <ShieldCheck className="w-3.5 h-3.5" />
                Whitelist Mode Blocker
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">100% Free Allowlist Blocking</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              The Allowlist Website Blocker: Block Everything Except What You Need
            </h1>

            <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 sm:p-7 backdrop-blur-sm text-slate-300 leading-relaxed text-base sm:text-lg space-y-4">
              <p>
                Most people start with a standard website blocklist: they block YouTube, Reddit, and X, hit start on a timer, and expect deep focus to follow. Ten minutes later, they are reading Wikipedia rabbit holes, checking sports scores, or browsing an obscure forum they forgot to add.
              </p>
              <p>
                An <strong>allowlist website blocker</strong> (also called whitelist mode) flips the equation. Instead of chasing every distraction across the web, you block everything except the handful of domains and study portals required for your current task.
              </p>
            </div>
          </div>

          {/* Section 1: Blocklist vs. Allowlist */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0" />
                Blocklist vs. Allowlist: Why Blocklists Fail
              </h2>
            </div>

            {/* Bold 40-60 word summary */}
            <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-4 text-amber-100 text-sm leading-relaxed">
              <p>
                <strong>
                  Traditional blocklists trap you in an endless game of whack-a-mole because the open internet contains billions of distracting sites. Blocking Reddit or Twitter only pushes a tired brain toward news feeds, niche forums, or browser games. An allowlist reverses that default by blocking everything except your approved work tools.
                </strong>
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-slate-900/40 border border-rose-500/20 rounded-2xl p-6 backdrop-blur-sm space-y-4">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                  <XCircle className="w-4 h-4" />
                  <span>The Blocklist Whack-a-Mole Trap</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Blocklists operate on an opt-out model: everything is allowed unless you explicitly ban it. Whenever you feel cognitive friction on a hard assignment, your brain automatically hunts for the next unblocked dopamine source.
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-400">
                  <li>You block Instagram, so you drift to Hacker News or sports blogs.</li>
                  <li>You block social media, so you check shopping sites or Amazon deals.</li>
                  <li>You spend more time updating your ban list than finishing your work.</li>
                </ul>
              </div>

              <div className="bg-slate-900/40 border border-emerald-500/30 rounded-2xl p-6 backdrop-blur-sm space-y-4">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>The Allowlist Sanctuary Model</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  An allowlist website blocker uses a zero-trust, opt-in model. By default, the entire web is muted. Only the 3 to 5 domains you deliberately whitelist are reachable until your focus sprint ends.
                </p>
                <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-300">
                  <li>Zero willpower needed to resist unexpected rabbit holes.</li>
                  <li>Instant clarity: every open tab belongs to your current goal.</li>
                  <li>Protects deep work momentum even when mental fatigue hits.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 2: How FlowState's Allowlist Works */}
          <section className="bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-emerald-950/30 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 backdrop-blur-sm space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              <ListChecks className="w-4 h-4" />
              <span>Step-by-Step Whitelist Mode</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              How FlowState&apos;s Allowlist Works
            </h2>

            {/* Bold 40-60 word summary */}
            <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-4 text-emerald-100 text-sm leading-relaxed">
              <p>
                <strong>
                  FlowState&apos;s allowlist mode puts your browser into a distraction-free silent state during active focus sessions. In under sixty seconds, you choose your essential study or work domains, enable surgical URL rules for research, and start your timer so every unapproved tab is automatically intercepted before it steals your attention.
                </strong>
              </p>
            </div>

            <div className="grid gap-4">
              <div className="bg-slate-950/60 border border-white/10 rounded-xl p-5 space-y-2">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center font-bold">
                    1
                  </span>
                  Install FlowState Blocker for Chrome or Edge
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Open the FlowState dashboard and connect the lightweight browser extension. It runs seamlessly on Google Chrome, Microsoft Edge, Brave, and Arc without slowing down your tabs or requiring a paid desktop license.
                </p>
              </div>

              <div className="bg-slate-950/60 border border-white/10 rounded-xl p-5 space-y-2">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center font-bold">
                    2
                  </span>
                  Add Your Essential Work &amp; Study Domains
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Switch to Allowlist Mode and list only what you need for the next block—such as <code>docs.google.com</code>, <code>github.com</code>, <code>notion.so</code>, or your university portal like Canvas.
                </p>
              </div>

              <div className="bg-slate-950/60 border border-white/10 rounded-xl p-5 space-y-2">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center font-bold">
                    3
                  </span>
                  Keep Specific Lectures Open with Path Rules
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Need a coding tutorial or a specific YouTube channel without opening the floodgates? Allow individual watch URLs or channels while keeping <code>/shorts</code> and algorithmic home feeds locked down.
                </p>
              </div>

              <div className="bg-slate-950/60 border border-white/10 rounded-xl p-5 space-y-2">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center font-bold">
                    4
                  </span>
                  Start Your Focus Timer to Lock In
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Once your Pomodoro or Deep Work session starts, any tab outside your allowlist is immediately intercepted with a calm reminder of your active goal—returning you straight to work.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Comparison Table */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <Scale className="w-6 h-6 text-emerald-400 shrink-0" />
                Comparison Table: FlowState vs. Cold Turkey vs. Freedom
              </h2>
            </div>

            {/* Bold 40-60 word summary */}
            <div className="bg-slate-900/60 border border-emerald-500/20 rounded-xl p-4 text-slate-200 text-sm leading-relaxed">
              <p>
                <strong>
                  Most website blockers charge recurring subscriptions or one-time Pro fees before unlocking whitelist mode. Cold Turkey gates allowlists behind a $39 upgrade, and Freedom requires a paid plan for full session blocking. FlowState includes allowlist blocking, surgical YouTube Shorts filtering, and a Pomodoro timer completely free.
                </strong>
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900/80 border-b border-white/10">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold text-white">
                      Allowlist Capability
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 font-bold text-emerald-400 bg-emerald-500/10 border-x border-emerald-500/20"
                    >
                      FlowState
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold text-slate-300">
                      Cold Turkey
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold text-slate-300">
                      Freedom
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="px-5 py-4 font-medium text-white">
                      Allowlist / Whitelist Mode Price
                    </td>
                    <td className="px-5 py-4 font-semibold text-emerald-300 bg-emerald-500/5 border-x border-emerald-500/20">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        100% Free
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      Paid Pro Only ($39)
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      Paid Plan ($3.33–$8.99/mo)
                    </td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-medium text-white">
                      Block Everything Except Approved Sites
                    </td>
                    <td className="px-5 py-4 font-semibold text-emerald-300 bg-emerald-500/5 border-x border-emerald-500/20">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        Built-in
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      Pro Tier Exceptions
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      Desktop App &ldquo;Block All&rdquo; + Exceptions
                    </td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-medium text-white">
                      Allow Specific YouTube Channels / Lectures
                    </td>
                    <td className="px-5 py-4 font-semibold text-emerald-300 bg-emerald-500/5 border-x border-emerald-500/20">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        Surgical URL Rules
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      Pro URL Exceptions
                    </td>
                    <td className="px-5 py-4 text-rose-400">
                      <span className="inline-flex items-center gap-1.5">
                        <X className="w-4 h-4 shrink-0" />
                        Domain-level only
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-medium text-white">
                      Built-in Pomodoro &amp; Deep Work Timer
                    </td>
                    <td className="px-5 py-4 font-semibold text-emerald-300 bg-emerald-500/5 border-x border-emerald-500/20">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        Synced Automatically
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      Basic Schedule / Timer (Pro)
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      Session Timer Only
                    </td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-medium text-white">
                      Chrome &amp; Microsoft Edge Support
                    </td>
                    <td className="px-5 py-4 font-semibold text-emerald-300 bg-emerald-500/5 border-x border-emerald-500/20">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        Full Support
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      Desktop Installer Required
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      Desktop App + Extension
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: FAQ */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                <HelpCircle className="w-6 h-6 text-indigo-400 shrink-0" />
                Frequently Asked Questions
              </h2>
            </div>

            {/* Bold 40-60 word summary */}
            <div className="bg-slate-900/60 border border-indigo-500/20 rounded-xl p-4 text-slate-200 text-sm leading-relaxed">
              <p>
                <strong>
                  Switching to an allowlist website blocker raises practical questions about browser compatibility and keeping educational resources accessible. Below are direct answers on how FlowState handles single YouTube channels, Microsoft Edge support, and strict focus sessions without locking you out of the tools you actually need.
                </strong>
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 space-y-2">
                <h3 className="text-lg font-bold text-white">
                  Can I allow only one YouTube channel?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Yes. With FlowState&apos;s surgical URL and allowlist rules, you can permit specific educational video URLs, playlists, or a single YouTube channel while blocking the rest of YouTube—including YouTube Shorts and algorithmic homepage recommendations—so you can watch lectures without falling into rabbit holes.
                </p>
              </div>

              <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 space-y-2">
                <h3 className="text-lg font-bold text-white">
                  Does it work on Edge?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Yes. FlowState Blocker works on Microsoft Edge as well as Google Chrome, Brave, Opera, and other Chromium-based browsers. It syncs directly with your FlowState web timer to enforce your allowlist in real time across your desktop focus sessions.
                </p>
              </div>

              <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 space-y-2">
                <h3 className="text-lg font-bold text-white">
                  What happens if I need a new reference site mid-session?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Unlike rigid kernel-level blockers that lock your entire computer, FlowState lets you manage your allowlist intentionally from your dashboard so you stay productive without breaking legitimate research workflows.
                </p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-8 sm:p-10 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-6 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <Layers className="w-3.5 h-3.5" />
                <span>Free Allowlist Website Blocker</span>
              </div>

              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Block Everything Except What Matters
              </p>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Stop playing whack-a-mole with endless blocklists. Launch FlowState, set your approved study and work sites, and finish your next deep work sprint distraction-free.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20"
                >
                  <Zap className="w-4 h-4 fill-slate-950" />
                  <span>Start Allowlist Mode Free</span>
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span>Open FlowState Dashboard</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          <RelatedArticles
            articles={GEO_RELATED_ARTICLES.filter(
              (article) => article.href !== "/allowlist-website-blocker"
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
