import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalTocItem } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Service — FlowState",
  description:
    "Terms of Service for FlowState: Guidelines and conditions for using our productivity platform.",
};

const toc: LegalTocItem[] = [
  { id: "acceptance-of-terms", label: "Acceptance of Terms" },
  { id: "use-of-service", label: "Use of Service" },
  { id: "limitation-of-liability", label: "Limitation of Liability" },
  { id: "changes-to-terms", label: "Changes to Terms" },
];

export default function TermsOfServicePage() {
  return (
    <LegalLayout
      title="Terms of Service"
      lastUpdated="Last updated December 1, 2026"
      toc={toc}
    >
      <section>
        <h2
          id="acceptance-of-terms"
          className="text-lg font-medium text-zinc-100 mt-12 mb-3 scroll-mt-24"
        >
          Acceptance of Terms
        </h2>
        <p className="text-[15px] leading-7 text-zinc-400">
          By accessing or using FlowState, you agree to be bound by these Terms
          of Service. If you do not agree, please discontinue use of the
          application.
        </p>
      </section>

      <section className="mt-10 pt-2 border-t border-white/[0.06]">
        <h2
          id="use-of-service"
          className="text-lg font-medium text-zinc-100 mt-12 mb-3 scroll-mt-24"
        >
          Use of Service
        </h2>
        <p className="text-[15px] leading-7 text-zinc-400">
          FlowState is provided &ldquo;as is&rdquo; for personal productivity.
          When using the platform, you agree to:
        </p>
        <ul className="mt-3 list-disc pl-5 marker:text-zinc-600 space-y-1.5 text-[15px] leading-7 text-zinc-400">
          <li>Use the app and browser extension for lawful personal focus workflows.</li>
          <li>
            Refrain from abusing API endpoints or attempting to compromise the
            service.
          </li>
        </ul>
      </section>

      <section className="mt-10 pt-2 border-t border-white/[0.06]">
        <h2
          id="limitation-of-liability"
          className="text-lg font-medium text-zinc-100 mt-12 mb-3 scroll-mt-24"
        >
          Limitation of Liability
        </h2>
        <p className="text-[15px] leading-7 text-zinc-400">
          FlowState is not liable for any data loss, missed deadlines, or
          indirect damages resulting from the use or inability to use the app.
        </p>
      </section>

      <section className="mt-10 pt-2 border-t border-white/[0.06]">
        <h2
          id="changes-to-terms"
          className="text-lg font-medium text-zinc-100 mt-12 mb-3 scroll-mt-24"
        >
          Changes to Terms
        </h2>
        <p className="text-[15px] leading-7 text-zinc-400">
          We reserve the right to update these terms at any time. Continued use
          of FlowState after updates constitutes acceptance of the revised terms.
        </p>
      </section>

      <div className="mt-12 pt-6 border-t border-white/[0.06] flex items-center justify-between text-sm text-zinc-400">
        <span>Looking for how we handle data?</span>
        <Link
          href="/privacy"
          className="text-zinc-200 hover:text-white underline underline-offset-4 transition-colors"
        >
          Privacy Policy →
        </Link>
      </div>
    </LegalLayout>
  );
}
