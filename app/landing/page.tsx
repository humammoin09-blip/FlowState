import type { Metadata } from "next";
import Link from "next/link";
import {
  Zap,
  Shield,
  Brain,
  CheckSquare,
  Flame,
  ArrowRight,
  Clock,
  Lock,
  Check,
} from "lucide-react";

export const metadata: Metadata = {
  title: "FlowState — Stop Losing Hours to Shorts. Start Deep Work.",
  description:
    "The only deep work timer with a built-in AI accountability coach and a hard website blocker.",
  alternates: {
    canonical: "https://flowstate-deepwork.vercel.app/landing",
  },
};

export default function LandingPage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Minimal Header */}
      <header className="border-b border-slate-800/80 bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/landing" className="flex items-center gap-2.5 text-slate-100">
            <div className="w-8 h-8 rounded-lg bg-slate-900 border border-emerald-500/40 flex items-center justify-center">
              <Zap className="w-4 h-4 text-emerald-500" />
            </div>
            <span className="font-bold text-base tracking-tight">FlowState</span>
          </Link>

          <Link
            href="/?launch=1"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors"
          >
            <span>Launch FlowState</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section (Full-screen dark section) */}
        <section className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 border-b border-slate-900">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-slate-900 text-emerald-500 text-xs font-semibold tracking-wide uppercase">
              <Zap className="w-3.5 h-3.5" />
              <span>Deep Work Operating System</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 leading-[1.1]">
              Stop Losing Hours to Shorts. Start Deep Work.
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              The only deep work timer with a built-in AI accountability coach and a hard website blocker.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/?launch=1"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors"
              >
                <span>Launch FlowState →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Product Preview Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden">
            {/* Mock Browser Top Bar */}
            <div className="px-4 py-3 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-700" />
                <span className="w-3 h-3 rounded-full bg-slate-700" />
                <span className="w-3 h-3 rounded-full bg-slate-700" />
              </div>
              <div className="px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs text-slate-400 font-mono">
                flowstate-deepwork.vercel.app
              </div>
              <div className="text-xs text-emerald-500 font-medium flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                <span>Blocker Active</span>
              </div>
            </div>

            {/* Mock Dashboard Layout */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-950">
              {/* Left Column: Timer & Blocker */}
              <div className="lg:col-span-7 space-y-6">
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-emerald-500" />
                      Deep Work Sprint
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                      Shorts &amp; Reels Blocked
                    </span>
                  </div>

                  <div className="py-4 text-center">
                    <div className="text-5xl sm:text-6xl font-mono font-bold tracking-tight text-slate-100">
                      45:00
                    </div>
                    <p className="text-sm text-slate-400 mt-2">
                      Current Focus: Finish System Architecture Spec
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-3">
                    <span className="px-5 py-2.5 rounded-lg bg-emerald-500 text-slate-950 text-sm font-bold">
                      Focus Active
                    </span>
                    <span className="px-5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-sm font-medium">
                      End Sprint
                    </span>
                  </div>
                </div>

                {/* Stat Row */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <div className="text-xs text-slate-400">Today&apos;s Focus</div>
                    <div className="text-2xl font-bold text-slate-100 mt-1">4.5 hrs</div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <div className="text-xs text-slate-400">Active Streak</div>
                    <div className="text-2xl font-bold text-emerald-500 mt-1">14 Days</div>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <div className="text-xs text-slate-400">Blocked Hits</div>
                    <div className="text-2xl font-bold text-slate-100 mt-1">19</div>
                  </div>
                </div>
              </div>

              {/* Right Column: MIT Tasks & AI Coach */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Today&apos;s MIT Blueprint
                  </div>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center gap-2.5 text-slate-400 line-through">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Audit database indexes (50m)</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-slate-100 font-medium">
                      <span className="w-4 h-4 rounded border border-emerald-500 shrink-0" />
                      <span>Write Q3 engineering roadmap (45m)</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-slate-300">
                      <span className="w-4 h-4 rounded border border-slate-700 shrink-0" />
                      <span>Review pull requests (30m)</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-500">
                    <Brain className="w-4 h-4" />
                    <span>AI Accountability Coach</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    &ldquo;You blocked 3 YouTube Shorts attempts in the last hour. Keep your browser locked to your roadmap doc for the next 20 minutes—start with the summary section.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Bento Grid (2x2) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Hard Blocker */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 space-y-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                <Shield className="w-5 h-5 text-emerald-500" />
              </div>
              <h2 className="text-xl font-bold text-slate-100">Hard Blocker</h2>
              <p className="text-slate-400 leading-relaxed">
                Automatically intercepts YouTube Shorts, Instagram Reels, and Reddit during active sprints while keeping your lectures and research docs open.
              </p>
            </div>

            {/* Card 2: AI Coach */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 space-y-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                <Brain className="w-5 h-5 text-emerald-500" />
              </div>
              <h2 className="text-xl font-bold text-slate-100">AI Coach</h2>
              <p className="text-slate-400 leading-relaxed">
                Breaks overwhelming assignments into immediate next steps and delivers real-time discipline feedback when procrastination hits.
              </p>
            </div>

            {/* Card 3: MIT Tasks */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 space-y-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-emerald-500" />
              </div>
              <h2 className="text-xl font-bold text-slate-100">MIT Tasks</h2>
              <p className="text-slate-400 leading-relaxed">
                Plan your Most Important Tasks in a focused daily blueprint so every timer sprint targets high-leverage work instead of busywork.
              </p>
            </div>

            {/* Card 4: Immutable Streak */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 space-y-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                <Flame className="w-5 h-5 text-emerald-500" />
              </div>
              <h2 className="text-xl font-bold text-slate-100">Immutable Streak</h2>
              <p className="text-slate-400 leading-relaxed">
                Track verified deep work hours on an honest consistency heatmap that rewards daily execution and protects your momentum.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-900">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
              Your Path to Unbreakable Focus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="relative overflow-hidden rounded-2xl bg-slate-900 border border-white/10 p-8 space-y-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-2 right-5 text-7xl font-extrabold text-white/5 leading-none"
              >
                1
              </span>
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-950 border border-emerald-500/30 text-emerald-500 font-bold text-sm">
                1
              </div>
              <h3 className="text-xl font-bold text-slate-100 relative z-10">
                1. Set Your Blueprint
              </h3>
              <p className="text-slate-400 leading-relaxed relative z-10">
                Define your goal and allowlist. Choose which sites are allowed (like YouTube for lectures) and block the rest.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative overflow-hidden rounded-2xl bg-slate-900 border border-white/10 p-8 space-y-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-2 right-5 text-7xl font-extrabold text-white/5 leading-none"
              >
                2
              </span>
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-950 border border-emerald-500/30 text-emerald-500 font-bold text-sm">
                2
              </div>
              <h3 className="text-xl font-bold text-slate-100 relative z-10">
                2. Start the Timer
              </h3>
              <p className="text-slate-400 leading-relaxed relative z-10">
                Launch a focus session. The AI Coach monitors your progress and locks down distracting websites automatically.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative overflow-hidden rounded-2xl bg-slate-900 border border-white/10 p-8 space-y-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-2 right-5 text-7xl font-extrabold text-white/5 leading-none"
              >
                3
              </span>
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-950 border border-emerald-500/30 text-emerald-500 font-bold text-sm">
                3
              </div>
              <h3 className="text-xl font-bold text-slate-100 relative z-10">
                3. Get Brutal Feedback
              </h3>
              <p className="text-slate-400 leading-relaxed relative z-10">
                Finish your session and face the AI Reality Check. Build your streak and watch your deep work hours compound.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* 4-Column SaaS Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 pt-14 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Column 1 (Brand) */}
            <div className="lg:col-span-5 space-y-4">
              <Link href="/landing" className="inline-flex items-center gap-2.5 text-slate-100">
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-emerald-500/40 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-emerald-500" />
                </div>
                <span className="font-bold text-base tracking-tight">FlowState</span>
              </Link>

              <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                Stop Losing Hours to Shorts. Start Deep Work.
              </p>

              <div className="pt-2 space-y-2.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Featured On
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://megalaun.ch/"
                    target="_blank"
                    rel="noopener"
                    className="inline-block opacity-80 hover:opacity-100 transition-opacity"
                  >
                    <img
                      src="https://megalaun.ch/badges/featured/asset"
                      alt="Featured on MegaLaunch"
                      width="140"
                      height="40"
                      style={{ width: "auto", height: "34px" }}
                    />
                  </a>
                  <a
                    href="https://listmysaas.xyz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block opacity-80 hover:opacity-100 transition-opacity"
                  >
                    <img
                      src="https://listmysaas.xyz/listmysaasbadgenormal.svg"
                      alt="Featured on ListMySaaS"
                      width="105"
                      height="36"
                      loading="lazy"
                      style={{ width: "auto", height: "34px" }}
                    />
                  </a>
                  <a
                    href="https://ftify.com/?ref=badge"
                    target="_blank"
                    rel="noopener"
                    className="inline-block opacity-80 hover:opacity-100 transition-opacity"
                  >
                    <img
                      src="https://ftify.com/badge"
                      alt="Listed on Ftify"
                      width="120"
                      height="36"
                      style={{ width: "auto", height: "34px" }}
                    />
                  </a>
                  <a
                    href="https://programmerneeds.com/tools/flowstate?utm_source=maker-site&utm_medium=badge&utm_campaign=flowstate"
                    target="_blank"
                    rel="noopener"
                    className="inline-block opacity-80 hover:opacity-100 transition-opacity"
                  >
                    <img
                      src="https://programmerneeds.com/api/badge/flowstate?v=10"
                      alt="Find FlowState on ProgrammerNeeds"
                      width="140"
                      height="36"
                      style={{ width: "auto", height: "34px" }}
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2 (Product) */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                Product
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link href="/?launch=1" className="hover:text-emerald-500 transition-colors">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/?launch=1" className="hover:text-emerald-500 transition-colors">
                    Focus Timer
                  </Link>
                </li>
                <li>
                  <Link href="/?launch=1" className="hover:text-emerald-500 transition-colors">
                    MIT Tasks
                  </Link>
                </li>
                <li>
                  <Link href="/?launch=1" className="hover:text-emerald-500 transition-colors">
                    Analytics
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3 (Legal) */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                Legal
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link href="/privacy" className="hover:text-emerald-500 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-emerald-500 transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4 (Support) */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                Support
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <a
                    href="mailto:humammoin09@gmail.com"
                    className="hover:text-emerald-500 transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-emerald-500 transition-colors">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 FlowState. All rights reserved.</p>

            <div className="flex items-center gap-4 pr-16 md:pr-20">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FlowState on X"
                className="text-slate-400 hover:text-emerald-500 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FlowState on GitHub"
                className="text-slate-400 hover:text-emerald-500 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
