import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalTocItem } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy — FlowState",
  description:
    "Privacy Policy for FlowState: Learn how we collect, use, and protect your information.",
};

const toc: LegalTocItem[] = [
  { id: "information-we-collect", label: "Information We Collect" },
  { id: "how-we-use-data", label: "How We Use Your Data" },
  { id: "local-storage", label: "Local Storage" },
  { id: "browser-extension", label: "Browser Extension Data Usage" },
  { id: "google-api-compliance", label: "Google API Compliance" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated="Last updated December 1, 2026"
      toc={toc}
    >
      <section>
        <h2
          id="information-we-collect"
          className="text-lg font-medium text-zinc-100 mt-12 mb-3 scroll-mt-24"
        >
          Information We Collect
        </h2>
        <p className="text-[15px] leading-7 text-zinc-400">
          We collect only the minimum information required to run FlowState and
          sync your work across devices:
        </p>
        <ul className="mt-3 list-disc pl-5 marker:text-zinc-600 space-y-1.5 text-[15px] leading-7 text-zinc-400">
          <li>
            Your email address and basic profile details (name, avatar) when you
            sign in with Google.
          </li>
          <li>
            Your focus session history, MIT tasks, blueprints, and streak records.
          </li>
        </ul>
      </section>

      <section className="mt-10 pt-2 border-t border-white/[0.06]">
        <h2
          id="how-we-use-data"
          className="text-lg font-medium text-zinc-100 mt-12 mb-3 scroll-mt-24"
        >
          How We Use Your Data
        </h2>
        <p className="text-[15px] leading-7 text-zinc-400">
          Your data is used solely to sync your progress across devices and
          generate coaching insights through the Gemini API. We never sell,
          rent, or share your personal data with third parties.
        </p>
      </section>

      <section className="mt-10 pt-2 border-t border-white/[0.06]">
        <h2
          id="local-storage"
          className="text-lg font-medium text-zinc-100 mt-12 mb-3 scroll-mt-24"
        >
          Local Storage
        </h2>
        <p className="text-[15px] leading-7 text-zinc-400">
          We use browser local storage to persist active timer state, allowlists,
          and UI preferences so your sessions continue seamlessly across reloads.
        </p>
      </section>

      <section className="mt-10 pt-2 border-t border-white/[0.06]">
        <h2
          id="browser-extension"
          className="text-lg font-medium text-zinc-100 mt-12 mb-3 scroll-mt-24"
        >
          Browser Extension Data Usage
        </h2>
        <p className="text-[15px] leading-7 text-zinc-400">
          FlowState Blocker runs locally in your browser. It checks the active
          tab&apos;s URL solely to enforce allowlist rules during focus
          sessions and never collects, stores, or transmits your browsing
          history.
        </p>
      </section>

      <section className="mt-10 pt-2 border-t border-white/[0.06]">
        <h2
          id="google-api-compliance"
          className="text-lg font-medium text-zinc-100 mt-12 mb-3 scroll-mt-24"
        >
          Google API Compliance
        </h2>
        <p className="text-[15px] leading-7 text-zinc-400">
          FlowState complies with the Google API Services User Data Policy.
          Google user data is never used for advertising and is never shared
          without your explicit consent.
        </p>
      </section>

      <div className="mt-12 pt-6 border-t border-white/[0.06] flex items-center justify-between text-sm text-zinc-400">
        <span>Looking for our terms of use?</span>
        <Link
          href="/terms"
          className="text-zinc-200 hover:text-white underline underline-offset-4 transition-colors"
        >
          Terms of Service →
        </Link>
      </div>
    </LegalLayout>
  );
}
