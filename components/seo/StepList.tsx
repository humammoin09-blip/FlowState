import React from "react";

export interface StepItem {
  name: string;
  text: string;
}

interface StepListProps {
  steps: StepItem[];
}

export default function StepList({ steps }: StepListProps) {
  return (
    <ol className="space-y-4">
      {steps.map((step, index) => (
        <li
          key={step.name}
          className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5 sm:p-6 flex gap-4 items-start"
        >
          <div
            aria-hidden="true"
            className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold text-sm flex items-center justify-center shrink-0"
          >
            {index + 1}
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base sm:text-lg font-semibold text-white">
              {step.name}
            </h3>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              {step.text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
