import React from "react";
import { HelpCircle } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  items: FaqItem[];
  heading?: string;
  id?: string;
  includeSchema?: boolean;
}

export default function FaqSection({
  items,
  heading = "Frequently Asked Questions",
  id = "faq",
  includeSchema = true,
}: FaqSectionProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id={id} className="space-y-5 scroll-mt-24">
      {includeSchema ? <JsonLd data={faqSchema} /> : null}
      <div className="flex items-center gap-2.5">
        <HelpCircle className="w-6 h-6 text-emerald-400 shrink-0" />
        <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
          {heading}
        </h2>
      </div>

      <div className="grid gap-4">
        {items.map((item) => (
          <div
            key={item.question}
            className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 space-y-2"
          >
            <h3 className="text-base sm:text-lg font-semibold text-white">
              {item.question}
            </h3>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
