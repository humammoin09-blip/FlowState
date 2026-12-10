import React from "react";
import Link from "next/link";
import { Zap } from "lucide-react";
import Footer from "@/components/Footer";

export interface LegalTocItem {
  id: string;
  label: string;
}

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  toc: LegalTocItem[];
  children: React.ReactNode;
}

export function LegalLayout({
  title,
  lastUpdated,
  toc,
  children,
}: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Hairline Top Bar */}
      <header className="sticky top-0 z-20 h-14 border-b border-white/[0.06] bg-zinc-950/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-zinc-100 hover:text-white transition-colors"
          >
            <div className="w-7 h-7 rounded-lg border border-white/[0.06] bg-zinc-900 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <span className="text-sm font-semibold tracking-tight">FlowState</span>
          </Link>

          <Link
            href="/?launch=1"
            className="text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            Open FlowState →
          </Link>
        </div>
      </header>

      {/* Two-Column Body */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_200px] gap-12 items-start">
          {/* Main Content */}
          <article className="max-w-[680px] text-left">
            <header className="space-y-3 pb-8 border-b border-white/[0.06]">
              <h1 className="text-3xl font-semibold tracking-tight text-zinc-100">
                {title}
              </h1>
              <p className="text-sm text-zinc-500">{lastUpdated}</p>
              <p className="text-sm text-zinc-400">
                Questions? Contact{" "}
                <a
                  href="mailto:humammoin09@gmail.com"
                  className="text-zinc-200 hover:text-white underline underline-offset-4 transition-colors"
                >
                  humammoin09@gmail.com
                </a>
                .
              </p>
            </header>

            <div>{children}</div>
          </article>

          {/* Sticky Table of Contents */}
          <aside className="hidden lg:block sticky top-24">
            <div className="text-xs font-medium text-zinc-400 mb-3">
              On this page
            </div>
            <nav aria-label="Table of contents" className="space-y-2">
              {toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block text-xs text-zinc-500 hover:text-zinc-200 transition-colors leading-relaxed"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
